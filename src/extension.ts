import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    let disposable = vscode.commands.registerCommand('extension.quickOpen.withPrefill', async () => {
        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            await vscode.commands.executeCommand('workbench.action.quickOpen', '');
            return;
        }

        const selection = editor.selection;
        const selectedText = editor.document.getText(selection);

        // Open the Quick Open input prefilled with the selected text...
        await vscode.commands.executeCommand('workbench.action.quickOpen', selectedText);

        // ...and pre-select that prefilled text so that typing new input
        // replaces it. This keeps the extension non-intrusive: if the user
        // does not want to search the selected text, they can simply start
        // typing (mirroring the default behavior of a focused input).
        // The Quick Open input does not expose a public select-all command
        // in every VS Code build, so this step is best-effort.
        try {
            await vscode.commands.executeCommand('workbench.action.quickOpenSelectAll');
        } catch {
            // Select-all is best-effort; the prefilled text remains editable.
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {
}