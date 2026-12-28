import { App, PluginSettingTab, Setting } from 'obsidian';
import MyPlugin from './main';

/** The settings this plugin saves. */
// export interface MyPluginSettings {
// 	/** An example text setting. */
// 	mySetting: string;
// }

/** The value of each setting until the user changes it. */
// export const DEFAULT_SETTINGS: MyPluginSettings = {
// 	mySetting: 'default',
// };

/** The plugin's tab in the Obsidian settings window. */
export class SettingTab extends PluginSettingTab {
	plugin: MyPlugin;

	constructor(app: App, plugin: MyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions() {
		return [
			{
				name: 'General Information',
				desc: "Tell the user, we don't have `setting` yet.",
			},
		];
	}

	/** Builds the tab's content each time the user opens it. */
	display(): void {
	}
}
