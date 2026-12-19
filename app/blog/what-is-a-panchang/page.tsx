import Article, { articleMeta } from '@/components/Article';

const slug = 'what-is-a-panchang';
export const metadata = articleMeta(slug);

export default function Page() {
  return (
    <Article
      slug={slug}
      lede="Every day in a Hindu almanac comes with five entries. Here is what each one measures, and why two families can disagree on a festival date."
    >
      <p>
        Open a printed Hindu almanac, or the panchang app on a relative&apos;s phone, and every day comes with five entries.
        They are the panchang&apos;s five limbs (pancha, five; anga, limb).
      </p>
      <h2>The five limbs</h2>
      <ul>
        <li>
          <strong>Tithi</strong>, the lunar day: the time the Moon takes to gain 12 degrees on the Sun. There are 30 in a
          lunar month, and they don&apos;t line up with sunrise.
        </li>
        <li>
          <strong>Vara</strong>, the weekday, each named for a graha (one of the nine moving lights Jyotish watches):
          Ravivara for the Sun, Somavara for the Moon, and so on.
        </li>
        <li>
          <strong>Nakshatra</strong>, the lunar mansion the Moon is passing through.
        </li>
        <li>
          <strong>Yoga</strong>, here not the practice but a measure: the longitudes of the Sun and Moon added together,
          divided into 27 parts.
        </li>
        <li>
          <strong>Karana</strong>, half a tithi.
        </li>
      </ul>
      <h2>Why it matters</h2>
      <p>
        Most Hindu festivals are fixed by tithi, not by the solar calendar. Diwali falls on the new-moon tithi (amavasya) of
        its month, so its date in the Gregorian calendar moves from year to year.
      </p>
      <h2>Different almanacs, different answers</h2>
      <p>
        Panchangs differ by region and by method. Some count the month from new moon to new moon (amanta, common in the
        south and west), others from full moon to full moon (purnimanta, common in the north). Some calculate from the
        formulae of classical texts such as the Surya Siddhanta, others from observed, modern astronomical positions (drik).
        So two families can disagree on a festival date and both be following their tradition correctly.
      </p>
      <p>Which panchang does your family follow, and do you know why?</p>
      <h2>Sources</h2>
      <ol className="sources">
        <li>Kim Plofker, Mathematics in India. Princeton: Princeton University Press, 2009.</li>
        <li>
          Government of India, Report of the Calendar Reform Committee. New Delhi: Council of Scientific and Industrial
          Research, 1955.
        </li>
      </ol>
    </Article>
  );
}
