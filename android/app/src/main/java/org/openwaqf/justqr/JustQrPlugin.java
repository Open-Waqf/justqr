package org.openwaqf.justqr;

import android.content.Context;
import android.content.Intent;
import android.print.PrintAttributes;
import android.print.PrintManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * What Capacitor's own plugins do not offer (used by src/app/native.ts):
 * - "sharedText": text another app sent with Android's Share. Kept until the page listens.
 * - print(): Android's print screen, with the page as styles.css lays it out for paper.
 */
@CapacitorPlugin(name = "JustQr")
public class JustQrPlugin extends Plugin {

    // Capacitor also calls this with the intent that started the app, so load() must not read it
    // again: every text would arrive twice, and "Undo" would lose what was typed before.
    @Override
    protected void handleOnNewIntent(Intent intent) {
        if (intent == null || !Intent.ACTION_SEND.equals(intent.getAction())) return;
        // Opened again from the recent apps list: the same share, already used.
        if ((intent.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        CharSequence text = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
        if (text == null) return;
        JSObject data = new JSObject();
        data.put("text", text.toString());
        notifyListeners("sharedText", data, true);
    }

    @PluginMethod
    public void print(PluginCall call) {
        String name = call.getString("name", "Just QR");
        getActivity().runOnUiThread(() -> {
            try {
                PrintManager printer = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                printer.print(
                    name,
                    getBridge().getWebView().createPrintDocumentAdapter(name),
                    new PrintAttributes.Builder().build()
                );
                call.resolve();
            } catch (RuntimeException e) {
                call.reject("Printing is not available", e);
            }
        });
    }
}
