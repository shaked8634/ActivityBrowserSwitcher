KPKG_TOOL = kpackagetool6
KWRT_TOOL = kwriteconfig6
QDBUS = qdbus6
PLUGIN_ID = activitybrowserswitcher

install:
	$(KPKG_TOOL) --type KWin/Script --install . || $(KPKG_TOOL) --type KWin/Script --upgrade .

dev_install:
	$(KWRT_TOOL) --file kwinrc --group Plugins --key $(PLUGIN_ID)Enabled false
	-$(KPKG_TOOL) --type=KWin/Script --remove $(PLUGIN_ID)
	$(KPKG_TOOL) --type KWin/Script --install .
	$(KWRT_TOOL) --file kwinrc --group Plugins --key $(PLUGIN_ID)Enabled true
	$(QDBUS) org.kde.KWin /KWin reconfigure

uninstall:
	$(KPKG_TOOL) --type KWin/Script --remove $(PLUGIN_ID)
