import Link from "next/link";

export function EditingHelp() {
  return (
    <section style={{ marginBottom: "2rem" }} aria-labelledby="editing-help-title">
      <h2 id="editing-help-title">Editing the website</h2>
      <p>Choose English or Japanese, make your changes, then select Save Draft. Preview shows the saved draft to you while signed in. Publish makes it visible to visitors. Administrators publish from this production dashboard.</p>
      <details>
        <summary>Where to edit text and images</summary>
        <ul>
          <li><strong>Page text and images</strong> in the navigation: the named editors cover About and Team introductions, Contact, company services, dining and events, city destinations, venue capacities, listing introductions, policy and confirmation pages. They control both existing design variants. The current homepage has its own editor here.</li>
          <li><Link href="/admin/globals/homepage">Homepage (new design)</Link>: banner text and slides, introduction, press logos and quotes, stay cards, managed housing, benefits, guest reviews, dining and events, and FAQ contact labels. View the result at <Link href="/?design=new">the new homepage</Link>.</li>
          <li><Link href="/admin/collections/properties">Properties</Link>: property names, descriptions, galleries, features and homepage property-card images. Under Media → Photo titles, choose an existing banner, gallery or room photo and enter its visible title. Titles are separate for English/Japanese; Media accessibility descriptions remain separate. The card image is separate from the homepage banner.</li>
          <li><Link href="/admin/collections/team-members">Team Members</Link>: profiles, portraits, job titles, LinkedIn links and display order.</li>
          <li><Link href="/admin/collections/pages">Pages</Link>: gallery, FAQ group selections and testimonials page. <Link href="/admin/collections/faqs">FAQs</Link> holds the questions and answers, including those shown on the homepage.</li>
          <li><Link href="/admin/collections/posts">Posts</Link>: blog and news content. <Link href="/admin/collections/venues">Venues</Link>: restaurant, meeting and banquet listings. <Link href="/admin/collections/web-stories">Web Stories</Link>: story slides.</li>
          <li><Link href="/admin/globals/site-settings">Site settings</Link>: existing identity, contact call to action, social profiles, upcoming-hotel announcements and footer/SEO fields.</li>
          <li>Upload a new image in <Link href="/admin/collections/media">Media</Link> (up to 4 MB), add its image description, then select it in the page or property. Existing hosted originals are protected from replacement and deletion.</li>
        </ul>
        <p>When adding a shared slide or card, complete and save both English and Japanese drafts before publishing. Page layouts, route identities and booking-engine inventory are managed separately. To change a photograph, upload a new Media item and select it in the appropriate page editor. Shared contact photographs are under Contact us and shared contact images.</p>
      </details>
    </section>
  );
}
