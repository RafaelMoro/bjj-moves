import { Metadata } from "next";
import { DailyShell, DaySection, RetroGroup, Topic } from "@/shared/components/DailyNotes";

export const metadata: Metadata = {
  title: 'Daily progress December 2026',
  description: 'Find daily notes improvements and observations for Brazilian Jiu-Jitsu in December 2026.',
};

export default function DailyDec2026Page() {
  return (
    <DailyShell title="December 2026">
      <DaySection id="dec-07" weekday="Monday" date="Dec 7th">
        <Topic
          title="ABC of guard passing"
          tag="Feedback"
          steps={[
            'Grips',
            'Angle',
            "Underhook (otherwise he takes your back)",
            'Level change',
            'Finish passing the guard',
          ]}
        />
        <RetroGroup variant="plain" title="Other notes" items={[
          {
            text: 'Passing the guard with the gi',
            children: ['With grips on the inside of his knees, one hand pulls and the other pushes, then work the angle'],
          },
          {
            text: 'Mount or side control',
            children: ['Put pressure on his head, make him react and keep him uncomfortable', 'Isolate the arms'],
          },
          {
            text: 'Guard',
            children: [
              "I didn't control his posture and let him stand up",
              'I managed to control his wrists',
              'Once he lifts his legs, abandon the arm triangle attempt from closed guard',
              'I landed a pendulum sweep',
            ],
          },
          {
            text: 'Back',
            children: [
              "I didn't go for the choke: I focused on taking the back completely",
              'Flatten his hips',
            ],
          },
        ]} />
      </DaySection>
    </DailyShell>
  );
}
