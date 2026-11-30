import SwiftUI

/// First run, once the language is chosen: asks where to keep the tasks.
struct WelcomeView: View {
    @ObservedObject var store: TodoStore
    @ObservedObject var ui: UIState

    @State private var message: String?

    /// Greeting and the two choices.
    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(tr("welcome.title")).font(.system(size: 14, weight: .bold))
            Text(tr("welcome.question"))
                .font(.system(size: 11))
                .foregroundColor(.secondary)
                .fixedSize(horizontal: false, vertical: true)

            choice("💾 " + tr("storage.mac"), tr("welcome.localDetail")) {
                Task {
                    do {
                        try await store.switchTo(.local, copyingTasks: false)
                        ui.welcome = false
                    } catch {
                        message = error.localizedDescription
                    }
                }
            }
            choice("☁️ " + tr("storage.notion"), tr("welcome.notionDetail")) {
                ui.preferredEdition = .notion
                ui.showSettings = true
            }

            if let message {
                Text(message).font(.system(size: 11)).foregroundColor(.red)
            }
        }
    }

    /// A large button with a title and a short explanation.
    private func choice(_ title: String, _ detail: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 3) {
                Text(title).font(.system(size: 13, weight: .bold))
                Text(detail)
                    .font(.system(size: 11))
                    .foregroundColor(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 12)
            .padding(.vertical, 10)
            .background(RoundedRectangle(cornerRadius: 12).fill(Color.primary.opacity(0.05)))
            .overlay(RoundedRectangle(cornerRadius: 12).strokeBorder(Color.primary.opacity(0.08)))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
    }
}
