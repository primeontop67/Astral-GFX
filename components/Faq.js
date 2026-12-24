const faq=[
["What can I order?","Graphics, websites, Discord bots and servers, Minecraft setups, editing and hosting. If it’s not listed, ask us."],
["How do I order?","Fill in the order box, copy your order and paste it in a ticket on our Discord."],
["How much does it cost?","See the Plans page for prices. For custom work, ask for a quote in your ticket."],
["Do website plans include a domain and hosting?","The Basic Website plan doesn’t. Ask us about other plans."],
["How long does it take, and how do I pay?","It depends on the job. Agree the delivery time, payment method, changes and refunds in your ticket before paying."]];
export default function Faq(){return <section><h2 className="mb-6 text-3xl font-bold">FAQ</h2><div className="space-y-3">{faq.map(([q,a])=><details key={q} className="card"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-3 text-slate2">{a}</p></details>)}</div></section>}
