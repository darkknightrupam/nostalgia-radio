import { ClockDisplay } from "@/components/ClockDisplay";
import { ListenerCount } from "@/components/ListenerCount";
import { SocialLinks } from "@/components/SocialLinks";

export function TopBar() {
  return (
    <div
      className="relative z-20 flex w-full items-start justify-between"
      style={{
        paddingTop: "max(1rem, env(safe-area-inset-top))",
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
      }}
    >
      <ClockDisplay />
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: "max(1rem, env(safe-area-inset-top))" }}
      >
        <ListenerCount />
      </div>
      <SocialLinks />
    </div>
  );
}
