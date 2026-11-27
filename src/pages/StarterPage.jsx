import { useNavigate } from "react-router-dom";

export default function StarterPage({
  imageSrc = "/loginpage.jpg",
  onDiscover,
}) {
  const navigate = useNavigate();
  const handleGetStarted = () => {
    onDiscover?.();
    navigate("/login");
  };
  return (
    <section className="relative w-full h-full min-h-full overflow-hidden bg-black">
      {/* Full-Screen Background Image */}
      <img
        src={imageSrc}
        alt="Kratos Insoles athletic runner on track"
        className="w-full h-full object-cover object-[0.1%_center]"
      />

      {/* Bottom Gradient for High Text Contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      {/* Bottom-Anchored Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between px-6 pt-8 md:pt-14 pb-10">
        {/* Top Brand Logo */}
        <img
          src="/logo.png"
          alt="Kratos Carbon Insoles"
          className="h-auto w-44 object-contain"
        />

        {/* Bottom Hero Copy & CTA */}
        <div>
          <h1 className="font-sans text-[36px] font-sans leading-[1.05] tracking-tight text-white uppercase">
            CLEAR THE
            <br />
            CLUTTER
            <br />
            TODAY
          </h1>

          <p className="mt-3 max-w-[260px] font-sans text-sm font-sans leading-relaxed text-zinc-200">
            Engineered comfort and support for every stride.
          </p>

          <button
            type="button"
            onClick={handleGetStarted}
            className="mt-6 flex h-12 w-full items-center justify-center rounded-xl bg-primary font-sans text-sm font-sans tracking-wide text-white transition-colors hover:bg-[#BE123C]"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
