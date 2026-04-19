import Monogram from "./ui/Monogram";

export default function Footer() {
  return (
    <footer className="py-20 px-6 bg-ink text-bg">
      <div className="mx-auto max-w-prose3 grid md:grid-cols-3 gap-10 items-start">
        <div>
          <Monogram letter="郁" size={72} className="!text-bg" />
          <p className="mt-4 text-xs text-bg/60 tracking-[0.25em] leading-relaxed">
            高中國文・第二冊・第八課
            <br />
            教學網站・圖像化歸納站
          </p>
        </div>
        <div className="text-xs text-bg/60 leading-relaxed">
          <div className="text-[10px] tracking-[0.3em] uppercase mb-3 text-bg/40">Source</div>
          課本與教師手冊改編
          <br />
          明・劉基《郁離子》
        </div>
        <div className="text-xs text-bg/60 leading-relaxed">
          <div className="text-[10px] tracking-[0.3em] uppercase mb-3 text-bg/40">Note</div>
          本站僅作教學圖像化歸納，
          <br />
          課本與注釋請以原書為準。
        </div>
      </div>
      <div className="mx-auto max-w-prose3 mt-14 pt-6 border-t border-bg/15 flex justify-between items-center text-[10px] text-bg/40 tracking-[0.25em] uppercase">
        <span>郁離子®</span>
        <span>Yu Li Zi — 2026</span>
      </div>
    </footer>
  );
}
