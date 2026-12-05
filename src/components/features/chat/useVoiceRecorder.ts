import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
  type RecordingOptions,
} from "expo-audio";
import { File } from "expo-file-system";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { checkRecording, describeTranscribeError, type VoiceErrorKind } from "@/lib/api/chat";
import { useTranscribe } from "@/lib/api/hooks";
import { VOICE_MAX_SECONDS, VOICE_MIME_TYPE } from "@/lib/constants";

/** Mono AAC at 64 kbps: about 0.5 MB a minute, well under the backend's 2 MB limit. */
const RECORDING_OPTIONS: RecordingOptions = { ...RecordingPresets.HIGH_QUALITY, numberOfChannels: 1, bitRate: 64000 };

export type VoiceStatus =
  | { kind: "idle" }
  | { kind: "requesting" }
  | { kind: "recording" }
  | { kind: "transcribing" }
  | { kind: "error"; error: VoiceErrorKind; canOpenSettings?: boolean };

/** Removes the recording from the cache: the voice is never kept on the device. */
function discard(uri: string | null) {
  if (!uri) return;
  try {
    const file = new File(uri);
    if (file.exists) file.delete();
  } catch {
    // Best effort: the OS clears the cache directory anyway.
  }
}

function fileSize(uri: string): number | null {
  try {
    const file = new File(uri);
    return file.exists ? file.size : null;
  } catch {
    return null;
  }
}

const releaseAudioMode = () => setAudioModeAsync({ allowsRecording: false }).catch(() => undefined);

/**
 * Records a voice question with the microphone, then turns it into text. Asks for the microphone
 * only when the visitor taps record, stops by itself at {@link VOICE_MAX_SECONDS}, and deletes the
 * audio file once it has been sent (or cancelled). `onText` receives the text to review; nothing is
 * sent to the chat automatically.
 */
export function useVoiceRecorder(onText: (text: string) => void) {
  const recorder = useAudioRecorder(RECORDING_OPTIONS);
  const recorderState = useAudioRecorderState(recorder, 250);
  const transcribe = useTranscribe();
  const [status, setStatus] = useState<VoiceStatus>({ kind: "idle" });
  const abort = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      abort.current?.abort();
      void releaseAudioMode();
    },
    [],
  );

  const start = async () => {
    setStatus({ kind: "requesting" });
    try {
      const permission = await requestRecordingPermissionsAsync();
      if (!permission.granted) {
        setStatus({ kind: "error", error: "permissionDenied", canOpenSettings: !permission.canAskAgain });
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
      setStatus({ kind: "recording" });
    } catch {
      void releaseAudioMode();
      setStatus({ kind: "error", error: "noMicrophone" });
    }
  };

  const stop = async () => {
    const durationMs = recorderState.durationMillis;
    setStatus({ kind: "transcribing" });
    let uri: string | null = null;
    try {
      await recorder.stop();
      uri = recorder.uri;
      await releaseAudioMode();
      if (!uri) throw new Error("No recording file");
      const problem = checkRecording(durationMs, fileSize(uri));
      if (problem) {
        setStatus({ kind: "error", error: problem });
        return;
      }
      abort.current?.abort();
      abort.current = new AbortController();
      const text = await transcribe.mutateAsync({ audio: { uri, mimeType: VOICE_MIME_TYPE }, signal: abort.current.signal });
      if (!text.trim()) {
        setStatus({ kind: "error", error: "failed" });
        return;
      }
      setStatus({ kind: "idle" });
      onText(text.trim());
    } catch (cause) {
      if (cause instanceof Error && cause.name === "AbortError") return;
      setStatus({ kind: "error", error: describeTranscribeError(cause) });
    } finally {
      discard(uri);
    }
  };

  const cancel = async () => {
    abort.current?.abort();
    setStatus({ kind: "idle" });
    if (!recorderState.isRecording) return;
    try {
      await recorder.stop();
    } catch {
      // Already stopped.
    }
    discard(recorder.uri);
    await releaseAudioMode();
  };

  const autoStop = useEffectEvent(() => void stop());
  const recording = status.kind === "recording";
  useEffect(() => {
    if (!recording) return;
    const timer = setTimeout(() => autoStop(), VOICE_MAX_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [recording]);
  const elapsedMs = recorderState.durationMillis;

  return {
    status,
    seconds: Math.floor(elapsedMs / 1000),
    start,
    stop,
    cancel,
    dismiss: () => setStatus({ kind: "idle" }),
  };
}
