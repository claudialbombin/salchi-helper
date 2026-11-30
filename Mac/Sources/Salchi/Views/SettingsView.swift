import ServiceManagement
import SwiftUI

/// Settings panel shown inside the card: where tasks are kept (this Mac or Notion, with the
/// Notion connection), language and "open at login".
struct SettingsView: View {
    @ObservedObject var store: TodoStore
    @ObservedObject var ui: UIState
    @ObservedObject private var l10n = L10n.shared

    @State private var selected: Edition = .local
    @State private var token = Keychain.load() ?? ""
    @State private var databaseLink = AppConfig.databaseID
    @State private var copyTasks = true
    @State private var launchAtLogin = SMAppService.mainApp.status == .enabled
    @State private var message: String?
    @State private var working = false

    /// Where tasks will go if the settings are saved now differs from where they are.
    private var switching: Bool { selected != store.edition }

    /// Open tasks that could be copied to the other place.
    private var copyableCount: Int { store.items.filter { !$0.isPending }.count }

    /// Copy is offered when switching from somewhere that has tasks.
    private var offersCopy: Bool { switching && store.edition != nil && copyableCount > 0 }

    /// Where tasks go, the language, "open at login" and the save button.
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(tr("storage.title")).font(.system(size: 14, weight: .bold))
            Picker("", selection: $selected) {
                Text(tr("storage.mac")).tag(Edition.local)
                Text(tr("storage.notion")).tag(Edition.notion)
            }
            .pickerStyle(.segmented)
            .labelsHidden()
            .onChange(of: selected) { _ in message = nil }

            if selected == .notion {
                notionSection
            } else {
                Text(tr("settings.macLocalNote", ["path": "Library/Application Support/Salchi"]))
                    .font(.system(size: 11))
                    .foregroundColor(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if offersCopy {
                Toggle(tr(selected == .notion ? "storage.copyToNotion" : "storage.copyToMac",
                          ["count": String(copyableCount)]), isOn: $copyTasks)
                    .font(.system(size: 12))
                    .fixedSize(horizontal: false, vertical: true)
            }

            Text(tr("settings.title")).font(.system(size: 14, weight: .bold)).padding(.top, 4)

            // Changes apply at once: the whole interface redraws in the new language.
            Picker(tr("settings.language"), selection: Binding(get: { l10n.language }, set: { l10n.choose($0) })) {
                ForEach(l10n.languages) { language in
                    Text(language.name).tag(language.code)
                }
            }
            .font(.system(size: 12))

            Toggle(tr("settings.autostart"), isOn: $launchAtLogin)
                .font(.system(size: 12))
                .onChange(of: launchAtLogin) { enabled in
                    if enabled {
                        try? SMAppService.mainApp.register()
                    } else {
                        try? SMAppService.mainApp.unregister()
                    }
                }

            HStack {
                if let message {
                    Text(message)
                        .font(.system(size: 11))
                        .foregroundColor(working ? .secondary : .red)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Spacer()
                Button(buttonTitle, action: save)
                    .keyboardShortcut(.defaultAction)
                    .disabled(working)
            }
        }
        .onAppear {
            selected = ui.preferredEdition ?? store.edition ?? .local
            ui.preferredEdition = nil
        }
    }

    /// Token and database fields, with short instructions.
    private var notionSection: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(tr("settings.macNotionSteps"))
                .font(.system(size: 11))
                .foregroundColor(.secondary)
                .fixedSize(horizontal: false, vertical: true)
            Link("notion.so/profile/integrations ↗", destination: URL(string: "https://www.notion.so/profile/integrations")!)
                .font(.system(size: 11, weight: .semibold))
            SecureField(tr("settings.tokenPlaceholder"), text: $token)
                .textFieldStyle(.roundedBorder)
            TextField(tr("settings.macDatabasePlaceholder"), text: $databaseLink)
                .textFieldStyle(.roundedBorder)
        }
    }

    private var buttonTitle: String {
        if switching { return tr(selected == .notion ? "storage.connect" : "storage.switch") }
        return tr(selected == .notion ? "settings.save" : "picker.confirm")
    }

    /// Saves the Notion connection and, if another place was selected, switches to it.
    private func save() {
        if selected == .notion {
            let trimmed = token.trimmingCharacters(in: .whitespacesAndNewlines)
            if !trimmed.isEmpty { Keychain.save(trimmed) }
            if let id = NotionID.extract(from: databaseLink) {
                AppConfig.databaseID = id
                databaseLink = id
            }
        }

        guard switching else {
            ui.showSettings = false
            store.refresh()
            return
        }

        let copy = offersCopy && copyTasks
        working = true
        message = tr(copy ? "storage.copying" : (selected == .notion ? "settings.connecting" : "storage.switching"))
        Task {
            do {
                try await store.switchTo(selected, copyingTasks: copy)
                message = nil
                ui.welcome = false
                ui.showSettings = false
            } catch {
                message = error.localizedDescription
            }
            working = false
        }
    }
}
