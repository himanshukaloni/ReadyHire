import RouteArt from '../components/RouteArt'
const faq = [['What do I need?', 'A resume in PDF, the job post and a few lines about yourself.'], ['How should I practise?', 'Answer out loud with the 90 second timer, then open the guidance and compare.'], ['Is the score a verdict?', 'No. It is an AI estimate of how your profile fits the post. Use it to decide what to study.']]
export default function About() {
  return (
    <>
      <section className="hero"><div><h1>About ReadyHire</h1><p>It is hard to prepare when you do not know what to study. ReadyHire turns one job post into a route you can follow.</p></div><RouteArt /></section>
      {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </>
  )
}
