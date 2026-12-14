"use client";

export function Plate3D() {
  return (
    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden" role="img" aria-label="Stylized iron weight plate">
      <div className="absolute h-[88%] w-[88%] rounded-full border border-white/25 bg-[radial-gradient(circle_at_34%_26%,#f4f0e5_0%,#bdb9ae_22%,#595852_48%,#171715_72%,#080808_100%)] shadow-[0_35px_90px_rgba(0,0,0,.7),inset_0_0_45px_rgba(0,0,0,.8)]" />
      <div className="absolute h-[66%] w-[66%] rounded-full border border-white/20 bg-[radial-gradient(circle_at_40%_35%,#55534c,#11110f_70%)] shadow-[inset_0_0_25px_rgba(0,0,0,.9)]" />
      <div className="absolute h-[34%] w-[34%] rounded-full border border-red/60 bg-[radial-gradient(circle_at_35%_30%,#e14a3f,#8f211c_65%,#260c0a)] shadow-[0_0_35px_rgba(197,50,42,.2)]" />
      <div className="absolute h-[94%] w-[94%] rounded-full border border-white/10" />
      <div className="absolute h-[78%] w-[78%] rounded-full border border-white/10" />
    </div>
  );
}
