package org.openwaqf.justqr;

import android.content.Intent;
import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(JustQrPlugin.class);
        // Android starts a closed app again with the same intent it was first opened with. The
        // shared text was used then: without this, it would come back over what was typed since.
        if (savedInstanceState != null) getIntent().removeExtra(Intent.EXTRA_TEXT);
        super.onCreate(savedInstanceState);
    }
}
