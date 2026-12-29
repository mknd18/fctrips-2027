import PageHeader from "@/components/page-headers/Pageheader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import React from "react";

export default function Theme() {
  return (
    <>
      <PageHeader heading="" />
      <section className="py-24 px-24 flex flex-col gap-2 bg-neutral-50 text-neutral-800 ">
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#0A2463]"></span>
          <span>Deep Ocean Blue (#0A2463) </span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#121826]"></span>
          <span>Teep Navy Blue (#121826)</span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#3AAFA9]"></span>
          <span>Teal Blue (#3AAFA9)</span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#5CC8D7]"></span>
          <span>Seafoam Teal - #5CC8D7</span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#D4AF37]"></span>
          <span>Luxury Gold - #D4AF37</span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#F5C44D]"></span>
          <span>Sunset Gold (#F5C44D) </span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#E0E0E0]"></span>
          <span>Platinum Gray - #E0E0E0</span>
        </div>
        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#D9D9D9]"></span>
          <span>Cool Gray (#D9D9D9) </span>
        </div>

        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#FF6B6B]"></span>
          <span>Sunset Coral - #FF6B6B</span>
        </div>

        <div className="flex gap-2 items-center p-2">
          <span className="w-5 h-5 bg-[#2A2A2A]"></span>
          <span>Charcoal Black - #2A2A2A</span>
        </div>
      </section>
      <section className="px-4 py-24 text-[var(--color-primary-text)] bg-[var(--color-primary-background)]">
        <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
        <h2>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</h2>
        <h3>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</h3>
        <h4>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</h4>
        <div className="py-10">
          <p className="para-lg">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit,
            voluptate cum et unde possimus voluptates minus! Corrupti qui
            recusandae provident nesciunt, nihil similique quibusdam ut incidunt
            sed, voluptatum iusto vero minus! Odio fugiat quisquam aut accusamus
            quam.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit,
            voluptate cum et unde possimus voluptates minus! Corrupti qui
            recusandae provident nesciunt, nihil similique quibusdam ut incidunt
            sed, voluptatum iusto vero minus! Odio fugiat quisquam aut accusamus
            quam.
          </p>
        </div>
      </section>

      <section className="py-24 px-12">
        <div>
          <h1>The Joke Tax Chronicles</h1>
          <p>
            Once upon a time, in a far-off land, there was a very lazy king who
            spent all day lounging on his throne. One day, his advisors came to
            him with a problem: the kingdom was running out of money.
          </p>
          <h2 className="mt-10 border-b">The King&apos;s Plan</h2>
          <p>
            The king thought long and hard, and finally came up with{" "}
            <a href="#" className="link-primary">
              a brilliant plan
            </a>
            : he would tax the jokes in the kingdom.
          </p>
          <blockquote>
            &quot;After all,&quot; he said, &quot;everyone enjoys a good joke,
            so it&apos;s only fair that they should pay for the privilege.&quot;
          </blockquote>
          <h3>The Joke Tax</h3>
          <p>
            The king&apos;s subjects were not amused. They grumbled and
            complained, but the king was firm:
          </p>
          <ul>
            <li>1st level of puns: 5 gold coins</li>
            <li>2nd level of jokes: 10 gold coins</li>
            <li>3rd level of one-liners : 20 gold coins</li>
          </ul>
          <p>
            As a result, people stopped telling jokes, and the kingdom fell into
            a gloom. But there was one person who refused to let the king&apos;s
            foolishness get him down: a court jester named Jokester.
          </p>
          <h3>Jokester&apos;s Revolt</h3>
          <p>
            Jokester began sneaking into the castle in the middle of the night
            and leaving jokes all over the place: under the king&apos;s pillow,
            in his soup, even in the royal toilet. The king was furious, but he
            couldn&apos;t seem to stop Jokester.
          </p>
          <p>
            And then, one day, the people of the kingdom discovered that the
            jokes left by Jokester were so funny that they couldn&apos;t help
            but laugh. And once they started laughing, they couldn&apos;t stop.
          </p>
          <h3>The People&apos;s Rebellion</h3>
          <p>
            The people of the kingdom, feeling uplifted by the laughter, started
            to tell jokes and puns again, and soon the entire kingdom was in on
            the joke.
          </p>
          <div className="my-6 w-full overflow-y-auto">
            <table>
              <thead>
                <tr>
                  <th>King&apos;s Treasury</th>
                  <th>People&apos;s happiness</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Empty</td>
                  <td>Overflowing</td>
                </tr>
                <tr>
                  <td>Modest</td>
                  <td>Satisfied</td>
                </tr>
                <tr>
                  <td>Full</td>
                  <td>Ecstatic</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The king, seeing how much happier his subjects were, realized the
            error of his ways and repealed the joke tax. Jokester was declared a
            hero, and the kingdom lived happily ever after.
          </p>
          <p>
            The moral of the story is: never underestimate the power of a good
            laugh and always be careful of bad ideas.
          </p>
        </div>
      </section>

      <section className="py-24 px-12">
        <div className="flex gap-2 items-center p-2 flex-wrap">
          <Button variant="default">Default</Button>
          <Button variant="secondary">secondary</Button>
          <Button variant="destructive">destructive</Button>
          <Button variant="ghost">Default</Button>
          <Button variant="link">Link</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div className="flex gap-2 items-center p-2 flex-wrap">
          <Button variant="default" size={"default"}>
            Default
          </Button>
          <Button variant="default" size={"icon"}>
            Icon
          </Button>
          <Button variant="default" size={"lg"}>
            lg
          </Button>
          <Button variant="default" size={"sm"}>
            sm
          </Button>
        </div>
        <div className="flex gap-2 items-center p-2 flex-wrap">
          <Button variant="default">
            <Mail className="w-4 h-4" />
            Default
          </Button>
          <Button variant="secondary" className="rounded-4xl">
            secondary
          </Button>
          <Button variant="destructive">destructive</Button>
          <Button variant="ghost">Default</Button>
          <Button variant="link">Link</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </section>

      <section className="py-24 px-12">
        <Input />
      </section>

      {/*       <footer className="bg-[#2A2A2A] text-[#F8F4E9] py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-[#D4AF37] text-xl font-bold mb-4">
              First Choice Trips
            </h3>
            <p>Luxury travel experiences crafted with perfection since 2025.</p>
          </div>
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-4">Contact Us</h4>
            <address className="not-italic">
              <p>123 Luxury Lane</p>
              <p>Travel City, TC 12345</p>
              <p className="mt-2">info@firstchoicetrips.com</p>
              <p>+1 (555) 123-4567</p>
            </address>
          </div>
          <div>
            <h4 className="text-[#D4AF37] font-bold mb-4">Newsletter</h4>
            <p>Subscribe for exclusive offers and travel inspiration.</p>
            <form className="mt-4 flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-l-lg flex-grow text-[#2A2A2A]"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c9a22f] text-[#2A2A2A] px-4 py-2 rounded-r-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </footer> */}
    </>
  );
}
