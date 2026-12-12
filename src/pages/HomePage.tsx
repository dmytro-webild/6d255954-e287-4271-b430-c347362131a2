import HeroProductTurn from "@/components/sections/hero/HeroProductTurn";
import FeaturesModelFlight from "@/components/sections/features/FeaturesModelFlight";
import FeaturesHighlightRail from "@/components/sections/features/FeaturesHighlightRail";
import FeaturesWornPortrait from "@/components/sections/features/FeaturesWornPortrait";
import FeaturesSoundRing from "@/components/sections/features/FeaturesSoundRing";
import FeaturesTallCards from "@/components/sections/features/FeaturesTallCards";
import PricingProductBuy from "@/components/sections/pricing/PricingProductBuy";
import LoaderMarkOrbit from "@/components/loaders/LoaderMarkOrbit";
import HeadphoneStage from "@/components/kit/HeadphoneStage";

export default function HomePage() {
  return (
    <>
      <LoaderMarkOrbit
        logoPath="M2.5 10.25a1.25 1.25 0 0 1 2.5 0v3.5a1.25 1.25 0 0 1-2.5 0ZM7.25 6.75a1.25 1.25 0 0 1 2.5 0v10.5a1.25 1.25 0 0 1-2.5 0ZM12 2.75a1.25 1.25 0 0 1 2.5 0v18.5a1.25 1.25 0 0 1-2.5 0ZM16.75 7.75a1.25 1.25 0 0 1 2.5 0v8.5a1.25 1.25 0 0 1-2.5 0ZM21.5 10.75a1.25 1.25 0 0 1 2.5 0v2.5a1.25 1.25 0 0 1-2.5 0Z"
        brand="Aria Max"
      />

      <HeadphoneStage
        colorways={[
          {
            name: "Purple",
            swatch: "#afa6bb",
            shell: "#d9cee7",
            cushion: "#968fa8",
            band: "#ece6ee"
          },
          {
            name: "Graphite",
            swatch: "#2a3139",
            shell: "#565961",
            cushion: "#202125",
            band: "#111214"
          },
          {
            name: "Sand",
            swatch: "#ccbeb1",
            shell: "#dccfbc",
            cushion: "#c4b4a4",
            band: "#efe3d3"
          },
          {
            name: "Blue",
            swatch: "#91a9b5",
            shell: "#92a7b0",
            cushion: "#5e6d75",
            band: "#64747d"
          },
          {
            name: "Orange",
            swatch: "#e2a48d",
            shell: "#f7bba2",
            cushion: "#ffaf8e",
            band: "#ffc197"
          }
        ]}
      />

      <div id="hero" data-webild-section="HeroProductTurn" data-webild-section-id="HeroProductTurn-1" data-section="hero">
        <HeroProductTurn
          title="Aria Max"
          notes={[
            "From $549 or $45.75/mo. for 12 mo.",
            "Free delivery and easy returns."
          ]}
          primaryButton={{
            text: "Buy",
            href: "#buy"
          }}
          model={{
            ry: -24,
            rx: 3,
            light: 0.55,
            color: "Graphite"
          }}
        />
      </div>

      <div id="design" data-webild-section="FeaturesModelFlight" data-webild-section-id="FeaturesModelFlight-1" data-section="features">
        <FeaturesModelFlight
          ariaLabel="Design"
          items={[
            {
              title: "Turn it up by touch.",
              description: "The control dial sits right under your finger, for volume, calls and tracks.",
              model: {
                ry: -52,
                rx: 8,
                rz: -14,
                color: "Orange"
              }
            },
            {
              title: "Soft where it counts.",
              description: "Memory foam wrapped in knit seals gently around your ear.",
              side: "right",
              model: {
                ry: -150,
                rx: 4,
                rz: 12,
                color: "Purple"
              }
            },
            {
              title: "Light on top.",
              description: "A breathable canopy spreads the weight, so you forget it is there.",
              model: {
                ry: -215,
                rx: 28,
                rz: -8,
                color: "Sand"
              }
            }
          ]}
        />
      </div>

      <div id="highlights" data-webild-section="FeaturesHighlightRail" data-webild-section-id="FeaturesHighlightRail-1" data-section="features">
        <FeaturesHighlightRail
          title="See what stands out."
          items={[
            {
              title: "Noise cancelling that shifts with you, from the street to the plane.",
              model: {
                ry: -128,
                rx: 14,
                rz: 8,
                scale: 2.1,
                fx: 0,
                fy: -0.16,
                light: 0.6,
                color: "Graphite"
              },
              side: "left"
            },
            {
              title: "Knit cushions that stay soft and cool for hours.",
              model: {
                ry: -36,
                scale: 1.9,
                fx: 0.07,
                fy: -0.2,
                color: "Orange"
              },
              background: "var(--tint-1)"
            },
            {
              title: "A woven canopy that spreads the weight, so you forget it is there.",
              model: {
                rx: 24,
                scale: 1.4,
                fy: 0.3,
                color: "Sand"
              },
              background: "var(--tint-3)",
              side: "left"
            },
            {
              title: "One crown for volume, calls and tracks.",
              model: {
                ry: -42,
                rx: 12,
                scale: 1.8,
                fx: 0.24,
                fy: -0.14,
                color: "Purple"
              },
              background: "var(--tint-2)"
            }
          ]}
        />
      </div>

      <div id="sound" data-webild-section="FeaturesWornPortrait" data-webild-section-id="FeaturesWornPortrait-1" data-section="features">
        <FeaturesWornPortrait
          title="Sound with room to move."
          description="A custom driver in each cup keeps bass tight and voices clear, however loud you listen."
          videoSrc="https://storage.googleapis.com/webild/default/templates/premium-headphones/worn-1600.mp4"
          posterSrc="https://storage.googleapis.com/webild/default/templates/premium-headphones/worn-poster-1600.webp"
          grainSrc="https://storage.googleapis.com/webild/default/templates/premium-headphones/grain-1600.webp"
          videoAlt="A woman listening to music with her eyes closed, wearing Aria Max"
          items={[
            {
              icon: "activity",
              title: "Adaptive sound",
              description: "listens inside the cup and tunes the sound to the shape of your ear, many times a second. Every song keeps its warmth and detail, even if you wear glasses or move around."
            },
            {
              icon: "waves",
              title: "Lossless audio",
              description: "over USB-C brings out every detail of the recording when you plug in. Hear the breath before a verse and the room around the band, just as it was mixed."
            },
            {
              icon: "radio",
              title: "Spatial sound",
              description: "puts music and films all around you, and keeps them in place when you turn your head. It feels less like wearing headphones and more like sitting in the best seat."
            }
          ]}
        />
      </div>

      <div id="noise" data-webild-section="FeaturesSoundRing" data-webild-section-id="FeaturesSoundRing-1" data-section="features">
        <FeaturesSoundRing
          tag="Active Noise Cancellation"
          title="The world, turned down."
          lead="Microphones on both cups listen to the noise around you"
          description="and cancel it before it reaches your ear. Step onto a train or into a busy office and it simply fades. When you want the world back, press one button and ambient mode lets it in."
          stats={[
            {
              label: "Listens with",
              value: "8 mics",
              description: "that find the noise and cancel it"
            },
            {
              label: "Stays quiet for",
              value: "20 hours",
              description: "of listening on a single charge"
            }
          ]}
        />
      </div>

      <div id="everyday" data-webild-section="FeaturesTallCards" data-webild-section-id="FeaturesTallCards-1" data-section="features">
        <FeaturesTallCards
          title="Easy from the first minute."
          items={[
            {
              title: "Battery.",
              description: "Five minutes of charge adds about an hour and a half.",
              headline: "Up to 20 hours of listening",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/premium-headphones/dance-1600.webp",
              imageAlt: "Woman dancing with blue headphones on"
            },
            {
              title: "Comfort.",
              description: "Foam cushions wrapped in knit follow the shape of your head.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/premium-headphones/cushion-1600.webp",
              imageAlt: "Close view of an orange ear cushion"
            },
            {
              title: "Fit.",
              description: "The canopy flexes to spread weight evenly.",
              headline: "Light on top",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/premium-headphones/canopy-1600.webp",
              imageAlt: "Sand headband canopy"
            },
            {
              title: "Case.",
              description: "Slip them in and they switch to low power by themselves.",
              headline: "Flat in your bag",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/premium-headphones/side-1600.webp",
              imageAlt: "Purple headphones from the side"
            },
            {
              title: "Sharing.",
              description: "Pair two sets to one phone and listen together.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/premium-headphones/calm-1600.webp",
              imageAlt: "Person with orange headphones listening with eyes closed"
            }
          ]}
        />
      </div>

      <div id="buy" data-webild-section="PricingProductBuy" data-webild-section-id="PricingProductBuy-1" data-section="pricing">
        <PricingProductBuy
          title="Pick your colour."
          name="Aria Max"
          price="$549"
          description="Comes with a soft case and a USB-C cable."
          colors={[
            {
              name: "Purple",
              swatch: "#afa6bb",
              shell: "#d9cee7",
              cushion: "#968fa8",
              band: "#ece6ee"
            },
            {
              name: "Graphite",
              swatch: "#2a3139",
              shell: "#565961",
              cushion: "#202125",
              band: "#111214"
            },
            {
              name: "Sand",
              swatch: "#ccbeb1",
              shell: "#dccfbc",
              cushion: "#c4b4a4",
              band: "#efe3d3"
            },
            {
              name: "Blue",
              swatch: "#91a9b5",
              shell: "#92a7b0",
              cushion: "#5e6d75",
              band: "#64747d"
            },
            {
              name: "Orange",
              swatch: "#e2a48d",
              shell: "#f7bba2",
              cushion: "#ffaf8e",
              band: "#ffc197"
            }
          ]}
          primaryButton={{
            text: "Buy",
            href: "#buy"
          }}
          model={{
            ry: -24,
            rx: 3,
            scale: 1.1
          }}
          items={[
            {
              icon: "truck",
              title: "Free delivery",
              description: "At your door in two to four days."
            },
            {
              icon: "undo",
              title: "Easy returns",
              description: "Send it back if it is not for you."
            },
            {
              icon: "credit-card",
              title: "Pay over time",
              description: "Split the price into monthly payments."
            },
            {
              icon: "recycle",
              title: "Trade in",
              description: "Get credit for your old pair."
            }
          ]}
        />
      </div>
    </>
  );
}
