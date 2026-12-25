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
  pocketpi: {
    sections: [
      {
        title: "The problem.",
        text: [
          "A coding agent can work on its own for a while. Then it has a question, needs an approval or is simply done, and it waits until I'm back at the desk.",
          "I wanted to start, watch and steer my agents from wherever I am, while the code and the agents stay on my own machines. And I didn't want a separate app for every agent.",
        ],
      },
      {
        title: "The architecture.",
        text: [
          "A small service, the hub, runs on the computer that has the code. It starts the agents, keeps track of their sessions and gives them their own Git worktrees when they need one. Phone and watch reach it through a relay that only passes on encrypted messages. The terminal talks to the hub directly.",
          "Every agent speaks differently, so each kind gets its own driver. The apps see one protocol, no matter which agent is working.",
        ],
        diagram: true,
      },
      {
        title: "Decisions.",
        text: [],
        points: [
          { title: "Events, not a mirrored terminal", text: "The hub reads structured events from the agents. That is why a tool call, a question or a diff can be a proper native view on a small screen. A terminal view exists, but it is optional." },
          { title: "One protocol, tested from both sides", text: "The apps are written in Kotlin, the hub in TypeScript. Both run their tests against the same example messages, so a change to the protocol has to work on both ends." },
          { title: "A small core", text: "The hub doesn't run the agent loop. Thinking and using tools stay with the agents. Its core sticks to what has to work every time, such as sessions, questions, approvals and notifications. Everything else, such as chat search, is an add-on that can be removed without breaking it." },
        ],
      },
      {
        title: "The hard parts.",
        text: [],
        points: [
          { title: "Bad connections", text: "A phone loses its network all the time. After a reconnect, the app catches up on what it missed. If it is unclear whether a prompt arrived, it doesn't quietly send it again, because the agent could do the work twice." },
          { title: "Trust", text: "A phone that can steer an agent can change code. Pairing takes a short-lived QR code plus a confirmation on the computer, every device gets its own key, and a lost one can be locked out." },
          { title: "Agents without supervision", text: "Runs that nobody watches get limits for working time, cost and how many may run at once. One switch pauses them all." },
          { title: "A round 1.5-inch display", text: "The watch app is not a smaller phone app. It shows status, takes short replies and answers questions. Approving straight from a notification is left out on purpose, because you couldn't see what you are approving." },
        ],
      },
      {
        title: "Where it stands.",
        text: ["PocketPi is a personal project that I build for my own work. The Android app is in testing on Google Play, and the code is private."],
      },
    ],
  },
};
