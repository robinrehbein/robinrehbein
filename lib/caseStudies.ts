export interface CaseStudy {
  /** `diagram` places the project's architecture figure after the text. */
  sections: { title: string; text: string[]; points?: { title: string; text: string }[]; diagram?: boolean }[];
}

/** Longer stories shown on a project's own page, by project slug. */
export const caseStudies: Record<string, CaseStudy> = {
  noah: {
    sections: [
      {
        title: "The problem.",
        text: [
          "A class trip, a team kitty, a running group's fees: someone has to hold the money. Without a legal form, a group rarely gets an account in its own name, so the money lands in one member's private account, next to rent and groceries.",
          "That puts the risk on one person and leaves everyone else guessing. Who has paid? What was spent, and on what? The answers live in spreadsheets and chat threads.",
        ],
      },
      {
        title: "The architecture.",
        text: [
          "Kotlin runs from the backend to the phones. The Android and iOS apps have native interfaces on top of one shared Kotlin Multiplatform core, which holds the domain logic and the API client. Below it sit the API contracts, written once in Kotlin and compiled into both the backend and the apps. The website and the internal admin app are built with React Router.",
          "Noah launches on Android and iOS first. A web app for the group account, separate from the website, exists as a prototype and will follow later.",
        ],
        diagram: true,
      },
      {
        title: "Why Kotlin Multiplatform.",
        text: ["React Native or Flutter would have shared more code. For an app that handles other people's money, we chose to share the logic and keep the rest native."],
        points: [
          { title: "Native interfaces", text: "Android feels like Android and iOS like iOS. Only the logic underneath is shared." },
          { title: "One language", text: "The apps share their domain logic. The API contracts and validation rules are shared with the backend too, so a rule is written once." },
          { title: "Close to the platform", text: "Security features such as biometrics and secure key storage are used directly, without a bridge in between." },
        ],
      },
      {
        title: "The hard parts.",
        text: [],
        points: [
          { title: "A legally sound account", text: "The biggest challenge wasn't code. Banking is built around people and registered organizations, and our groups are neither. Finding a legally sound way to give them an account of their own was harder than any of the engineering." },
          { title: "Banking and identity", text: "Connecting to a banking partner and verifying identities means strict requirements, while signing up still has to feel simple to a teacher or a coach." },
          { title: "Several platforms, a small team", text: "Android, iOS, the admin app and the backend have to agree on every field. The shared core and contracts keep the two apps aligned, and the admin app is type-checked against the API it calls." },
        ],
      },
      {
        title: "Where it stands.",
        text: ["Noah is in a closed test with its first groups. The waitlist is open, and the launch is planned for 2027."],
      },
    ],
  },
};
