import Image from "next/image";

export default function UserAvatarButton() {
  return (
    <button className="overflow-ellipsis rounded-full">
      <Image src="/images/avatar.png" alt="avatar" width={40} height={40} />
    </button>
  );
}
