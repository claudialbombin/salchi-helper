import Foundation

/// Where Salchi keeps the tasks. Salchi ships as a single app; the two ways of storing tasks
/// are still called "editions".
///
/// The user picks one the first time Salchi opens and can switch later in the settings. The
/// choice is saved in `UserDefaults` (key `edition`).
enum Edition: String {
    /// Tasks live in a Notion database, shared with other devices and the Notion apps.
    case notion
    /// Tasks live in a JSON file on this Mac. No account needed.
    case local

    private static let defaultsKey = "edition"

    /// The saved choice, if any.
    static var saved: Edition? {
        get { UserDefaults.standard.string(forKey: defaultsKey).flatMap(Edition.init(rawValue:)) }
        set { UserDefaults.standard.set(newValue?.rawValue, forKey: defaultsKey) }
    }

    /// Edition to start with: the saved choice or, for an install that predates the single
    /// app (versions 1.x shipped one app per edition), whatever the old app left behind.
    /// The guess is saved so it is only made once.
    ///
    /// - Returns: `nil` when the user still has to choose.
    static func resolve() -> Edition? {
        if let saved { return saved }
        let guessed: Edition?
        if Keychain.load() != nil {
            guessed = .notion
        } else if FileManager.default.fileExists(atPath: LocalBackend.defaultFileURL.path) {
            guessed = .local
        } else {
            guessed = nil
        }
        if let guessed { saved = guessed }
        return guessed
    }
}
