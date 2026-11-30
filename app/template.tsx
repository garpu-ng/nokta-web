// The page box. The skip link's target sits on it rather than on a wrapper
// of its own: .nk-page-fade is the flex child .shell sizes, and another div
// between them would take the flex sizing away from it. (The name is
// historical: there is no fade any more. docs/style.md rules out motion that
// shows nothing about the work.)
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="nk-page-fade" id="nk-main">
      {children}
    </div>
  );
}
