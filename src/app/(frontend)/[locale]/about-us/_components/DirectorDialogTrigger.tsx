"use client";

export function DirectorDialogTrigger({
  dialogId,
  label,
  name,
}: {
  dialogId: string;
  label: string;
  name: string;
}) {
  const openDialog = () => {
    const dialog = document.getElementById(dialogId);
    if (dialog instanceof HTMLDialogElement && !dialog.open) {
      dialog.showModal();
    }
  };

  return (
    <button
      aria-label={`${name}: ${label}`}
      className="bg-brand min-h-11 rounded-full px-7 text-sm text-white uppercase transition-colors hover:bg-[#2e5f8f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      onClick={openDialog}
      type="button"
    >
      {label}
    </button>
  );
}
