import Image from "next/image";

const GUTTER_CLASS =
  "pointer-events-none fixed bottom-0 hidden w-[calc((100%-120rem)/2)] items-end justify-center px-6 min-[2400px]:flex";

export default function MascotSides() {
  return (
    <div aria-hidden>
      <div className={`${GUTTER_CLASS} left-0`}>
        <Image
          src="/mascot-1.png"
          alt=""
          width={340}
          height={420}
          className="h-auto w-full max-w-70 object-contain"
        />
      </div>

      <div className={`${GUTTER_CLASS} right-0`}>
        <Image
          src="/mascot-2.png"
          alt=""
          width={340}
          height={420}
          className="h-auto w-full max-w-70  object-contain"
        />
      </div>
    </div>
  );
}