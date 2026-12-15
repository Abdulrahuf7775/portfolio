import Image from "next/image";
import { profile } from "@/data/cv";

/** Round avatar: the photo if there is one, otherwise the initials. */
export function Avatar({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-linear-135 from-edge to-panel2 font-extrabold text-acc ${className}`}
    >
      {profile.avatar ? (
        <Image src={profile.avatar} alt={profile.name} fill sizes="132px" className="origin-[50%_30%] scale-[1.3] object-cover object-[50%_18%]" />
      ) : (
        profile.initials
      )}
    </div>
  );
}

const avatarBig =
  "size-[104px] text-[34px] desk:size-[132px] desk:text-[44px] shadow-[0_0_0_4px_rgb(94_234_212/0.25),0_20px_50px_rgb(0_0_0/0.35)]";

/**
 * Photo, name and title. Rendered three times on wide screens: a hidden slot
 * in the hero, a hidden slot in the sidebar, and the fixed copy that travels
 * between them as you scroll.
 */
export function Identity({
  align,
  avatarRef,
  roleRef,
  as = "div",
}: {
  align: "center" | "start";
  avatarRef?: React.Ref<HTMLDivElement>;
  roleRef?: React.Ref<HTMLDivElement>;
  as?: "div" | "h1";
}) {
  const Name = as;
  return (
    <>
      <div ref={avatarRef} className="will-change-[margin]">
        <Avatar className={avatarBig} />
      </div>
      <Name
        className={`mt-[22px] mb-2.5 text-[clamp(42px,12vw,72px)] leading-none font-extrabold tracking-[-0.035em] desk:text-[84px] desk:whitespace-nowrap ${
          align === "center" ? "text-center" : ""
        }`}
      >
        {profile.name}
      </Name>
      <div
        ref={roleRef}
        className="w-max max-w-full text-[19px] font-semibold text-[#ece7de] will-change-[margin] desk:text-2xl desk:whitespace-nowrap"
      >
        {profile.role} · {profile.location}
      </div>
    </>
  );
}
