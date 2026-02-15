import {
  LayoutGrid,
  Layers,
  Palette,
  Shirt,
  Gift,
  ExternalLink,
} from "lucide-react";

const features = [
  { icon: LayoutGrid, gradientIcon: false },
  { icon: Layers, gradientIcon: false },
  { icon: Palette, gradientIcon: true },
  { icon: Shirt, gradientIcon: false },
  { icon: Gift, gradientIcon: false },
  { icon: ExternalLink, gradientIcon: false },
].map((f) => ({
  ...f,
  title: "Fully Customizable",
  desc: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem",
}));

export default function FeatureBoxes() {
  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="mb-14">
          <h2 className="text-white font-bold text-[40px] mb-4">
            Feature Boxes
          </h2>
          <p className="text-[#A1A1AA] text-[16px] max-w-[600px] leading-[1.7]">
            A good design is not only aesthetically pleasing, but also
            functional. It should be able to solve the problem
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-[#2A2D38] bg-[#1B1E27] p-8 transition-all duration-300 hover:border-[#8054FF]"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={
                    feature.gradientIcon
                      ? {
                          background:
                            "linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)",
                        }
                      : { background: "#232634" }
                  }
                >
                  <Icon size={24} className="text-white" strokeWidth={2} />
                </div>

                <h3 className="text-white font-semibold text-[20px] mb-3">
                  {feature.title}
                </h3>

                <p className="text-[#A1A1AA] text-[15px] leading-[1.7]">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
