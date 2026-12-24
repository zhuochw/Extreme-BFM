// Inline playback starts muted. The full player starts with English narration enabled.
window.HERO_VIDEO = {
  src: "assets/media/hero/extreme-bfm-v14-narrated.mp4?v=20261224j",
  narrated: true,
  fullSrc: "",
  poster: "assets/media/hero/extreme-bfm-v14.jpg",
  duration: "2:59",
  toolbarLabel: "Zero-shot deployment on a 29-DoF Unitree G1 humanoid",
};

// Each slug maps to a silent MP4 and a JPEG in assets/media/<category>/.
// Kick times are video seconds from figures/fig6/contacts.csv, rounded to 0.1 s.
window.DEMO_CATEGORIES = [
  {
    id: "perturbed",
    tab: "With perturbations",
    title: "Extreme Motion Tracking Under Perturbations",
    subtitle: "Select a timestamp to start playback just before a kick.",
    clips: [
      { slug: "cmu-85-14", title: "Dance and back handsprings", motion: "CMU 85_14", duration: "0:27", kicks: [3.9, 14.8, 23.0] },
      { slug: "cmu-85-13", title: "Inverted breakdance", motion: "CMU 85_13", duration: "0:13", kicks: [5.0, 8.8] },
      { slug: "cmu-85-04", title: "Floorwork to handstand", motion: "CMU 85_04", duration: "0:24", kicks: [7.4] },
    ],
  },
  {
    id: "extreme-motion",
    tab: "Without perturbations",
    title: "Extreme Motion Tracking Without Perturbations",
    subtitle: "The final three trials show partial executions.",
    clips: [
      { slug: "side-flip", title: "Side flip", motion: "CMU 90_08", duration: "0:07" },
      { slug: "webster", title: "Webster flip", motion: "CMU 85_06", duration: "0:15" },
      { slug: "flare", title: "Windmill", motion: "CMU 90_28", duration: "0:12" },
      { slug: "spinning-kick", title: "Spinning jump kick", motion: "CMU 90_06", duration: "0:10" },
      { slug: "flying-kick", title: "Flying spin kick", motion: "CMU 85_01", duration: "0:10" },
      { slug: "crawl-backflip", title: "Crawl to backflip", motion: "CMU 90_19", duration: "0:13" },
      { slug: "forward-roll", title: "Forward roll", motion: "CMU 90_34", duration: "0:09" },
      { slug: "backward-roll", title: "Backward roll", motion: "CMU 90_01", duration: "0:07" },
      { slug: "cmu-85-13", title: "Inverted breakdance", motion: "CMU 85_13", duration: "0:13" },
      { slug: "cmu-85-04", title: "Floorwork to handstand", motion: "CMU 85_04", duration: "0:23" },
      { slug: "dance-69-b", title: "Breakdance", motion: "CMU 85_12", duration: "0:25" },
      { slug: "double-flip", title: "Dance and back handsprings", motion: "CMU 85_14", duration: "0:28", partial: true },
      { slug: "flip-sequence", title: "Tumbling Combo", motion: "CMU 90_29", duration: "0:14", partial: true },
      { slug: "flying-kick-b", title: "Flying spin kick", motion: "CMU 85_02", duration: "0:13", partial: true },
    ],
  },
  {
    id: "teleoperation",
    tab: "Teleoperation",
    title: "Teleoperation",
    subtitle: "The G1 follows the operator’s whole-body movements in real time.",
    clips: [
      { slug: "stepping", title: "Arm swings and stepping", duration: "0:18", revision: "20261222i" },
      { slug: "seated", title: "Sitting and leg raises", duration: "0:55", revision: "20261222i", holdLastFrame: true },
      { slug: "walking", title: "Walking backward and forward", duration: "0:10", revision: "20261222i" },
      { slug: "prone", title: "Lowering to a prone position", duration: "0:16", revision: "20261222i" },
    ],
  },
  {
    id: "fall-recovery",
    tab: "Fall recovery",
    title: "Fall Recovery",
    subtitle: "The G1 regains its footing after repeated kicks in one continuous trial.",
    clips: [
      { slug: "balance", title: "Balance and recovery", duration: "1:46", falls: [29, 94] },
    ],
  },
  {
    id: "reward-optimization",
    tab: "Reward optimization",
    title: "Reward Optimization",
    subtitle: "One frozen policy follows six different locomotion commands.",
    clips: [
      { slug: "forward", title: "Forward walking", duration: "0:04", revision: "20261222i" },
      { slug: "step-left", title: "Stepping left", duration: "0:05", revision: "20261222i" },
      { slug: "step-right", title: "Stepping right", duration: "0:04", revision: "20261222i" },
      { slug: "turn-left", title: "Turning left in place", duration: "0:11", revision: "20261222i" },
      { slug: "turn-right", title: "Turning right in place", duration: "0:11", revision: "20261222i" },
      { slug: "walking-turn", title: "Walking while turning", duration: "0:12", revision: "20261222i" },
    ],
  },
];
