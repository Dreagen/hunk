import type { AppTheme } from "../../themes";
import { ConfirmDialog, confirmDialogHeight } from "./ConfirmDialog";

/** Render the confirmation shown when quitting a review that still holds notes or comments. */
export function NotesQuitDialog({
  onCancel,
  onConfirm,
  terminalHeight,
  terminalWidth,
  theme,
}: {
  onCancel: () => void;
  onConfirm: () => void;
  terminalHeight: number;
  terminalWidth: number;
  theme: AppTheme;
}) {
  return (
    <ConfirmDialog
      actions={[
        { keyLabel: "enter/y", label: "quit", run: onConfirm },
        { keyLabel: "esc/n", label: "stay", run: onCancel },
      ]}
      height={confirmDialogHeight(2)}
      terminalHeight={terminalHeight}
      terminalWidth={terminalWidth}
      theme={theme}
      title="Quit review?"
      width={60}
      onClose={onCancel}
    >
      <box style={{ width: "100%", height: 1 }}>
        <text fg={theme.muted}>This review has notes or comments.</text>
      </box>
      <box style={{ width: "100%", height: 1 }}>
        <text fg={theme.muted}>Quitting will discard them.</text>
      </box>
    </ConfirmDialog>
  );
}
