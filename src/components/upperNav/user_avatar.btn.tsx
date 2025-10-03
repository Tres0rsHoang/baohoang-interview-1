import Image from "next/image";

export default function UserAvatarButton() {
  return (
    <div className="rounded-full overflow-hidden flex items-center justify-center">
      <Image
        src="/images/avatar.png"
        width={35}
        height={35}
        alt="avatar"
      ></Image>
    </div>
  );
}
