# Health Record

Log daily habits with a tap, enter sleep and wake times together after waking, and review trends by week or month. Records are Markdown notes in your vault.

[简体中文](./README.md) · [Installation](#installation) · [Privacy and permissions](#privacy-and-permissions) · [Report an issue](https://github.com/duany2026/obsidian-health-record/issues)

Requires Obsidian 1.11.0 or later on desktop or mobile. The interface follows Obsidian and supports English, Simplified Chinese and Traditional Chinese.

## Get started

1. Open Health Record from the ribbon. Tap a counter to record the current time. Enable the note button for a type and use the pen icon to add a note. Sleep and water are enabled initially.
2. No bedtime action is necessary. Choose **I woke up** in the morning and check both the onset and wake times before saving. Sleep belongs to the night it started, not the morning you logged it.
3. Use the arrows to review earlier days. Historical counts are read-only. Add a past record to fill a gap. Tap an entry to edit it or use Manage to inspect notes, delete or jump to the source. Undo applies to the last quick record in this session.
4. Open statistics to choose a week or month. Settings switch between rolling 7/30-day windows and calendar weeks/months. Use Today to return to logging.

## Storage and limits

In plugin settings, open **Data and storage → Change**. Choose a folder and a monthly (default) or yearly archive period. If an existing folder is missing, choose **Rescan**. Check the folder before saving.

The period applies to new records only. Switching to yearly files does not merge monthly notes. Older records in the same folder remain readable in their original files and language.

**Changing folders is different:** the plugin reads only the selected folder and does not move files. If records disappear after a switch, check the previous folder first.

English files use `Health Records/Health Records 2026-10.md` or `Health Records/Health Records 2026.md`.

```markdown
# Health Records

## 2026-10-18 Sun
- Sleep | 23:40 | 07:10
- Water | 08:20
```

One main sleep period per night is supported, not naps or split sleep. Custom types are counters. Removing a type leaves existing lines in the file. Keep backups outside the selected folder. If a record is missing, check the source heading, selected folder and registered types. Let sync finish before editing; refresh after a conflict.

## Installation

**Community plugins (recommended):** In Obsidian, go to Settings → Community plugins → Browse. Search for **Health Record**, then install and enable it. To check for updates, return to Community plugins.

For manual installation, download `main.js`, `manifest.json` and `styles.css` from [Releases](https://github.com/duany2026/obsidian-health-record/releases/latest). Place them directly in `.obsidian/plugins/health-record/` inside your vault. Restart Obsidian and enable **Health Record**. Back up notes and settings first. For manual upgrades, disable the plugin, replace only those three files and keep `data.json`.

## Privacy and permissions

No network requests or access to files outside the vault. Records are plain text, not encrypted by this plugin. Preferences are stored in `data.json`. Review access to these notes if you share or sync your vault.

No payment, account, ads or telemetry. Open source under the [MIT license](./LICENSE) by [duany](https://github.com/duany2026).

[Release history](https://github.com/duany2026/obsidian-health-record/releases)
