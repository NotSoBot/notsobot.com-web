import type { LegalDocument } from './legal';

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  effective: "November 12, 2026",
  lastUpdated: "December 11, 2026",
  intro: "Please read these Terms of Service carefully before using NotSoBot. They explain what you can and can't do with the Service, what we store when you use it, and how to reach us. Changed on November 28, 2026: the Service now includes the games website at notsogames.com and Retro, Retro has its own rules for the game files You load, and Section 11 names Our copyright agent and how to send a copyright notice. Changes that limit what You can do take effect on December 28, 2026.",
  sections: [
    {
      title: "Section 1 - Definitions",
      blocks: [
        {type: 'paragraph', text: "For the purposes of these Terms:"},
        {type: 'list', items: [
          "\"Company\", \"We\", \"Us\" or \"Our\" refers to Not So LLC (doing business as NotSoCompany), a Delaware limited liability company, 254 Chapman Rd, Ste 208 #8692 Newark, Delaware 19702.",
          "\"Service\" refers to NotSoBot, including the NotSoBot Discord application (its slash commands, prefixed commands, context menu commands and user-installed commands), the website at notsobot.com, the games website at notsogames.com, and the NotSoBot API.",
          "\"Discord\" refers to Discord Inc. and the Discord platform through which most of the Service is used.",
          "\"Your Content\" means anything You provide to the Service, including command text, prompts, attachments, URLs, tags, reminders, reports and audio samples.",
          "\"Output\" means anything the Service generates in response to Your Content, including edited media, AI-generated text, images and audio.",
          "\"Third-party Service\" means any service, website or content provider that is not owned or controlled by the Company and that the Service relies on or links to.",
          "\"You\" means the individual using the Service, or the server, company or other entity on whose behalf that individual is using it.",
        ]},
      ],
    },
    {
      title: "Section 2 - Acceptance and Eligibility",
      blocks: [
        {type: 'paragraph', text: "By adding NotSoBot to a server, installing it to your account, running any of its commands, or using the website or API, You agree to these Terms and to Our Privacy Policy. If You don't agree, don't use the Service. A server administrator who adds NotSoBot to a server is responsible for making sure its use in that server follows these Terms."},
        {type: 'paragraph', text: "You must be at least 18 years old to use the Service. The Company does not permit anyone under 18 to use it. Features marked as NSFW are only available in channels Discord marks as age-restricted."},
        {type: 'paragraph', text: "You must also follow the Discord Terms of Service and Discord Community Guidelines while using the Service. Nothing in these Terms permits anything Discord's terms prohibit."},
      ],
    },
    {
      title: "Section 3 - Acceptable Use",
      blocks: [
        {type: 'paragraph', text: "You agree not to use the Service to:"},
        {type: 'list', items: [
          "create, upload, request or distribute child sexual abuse material or any sexualized content involving minors, whether real or AI-generated",
          "create or share sexual or intimate imagery of a real person without their consent, or sexual deepfakes of anyone",
          "clone, imitate or generate the voice of any person without their explicit permission",
          "harass, threaten, dox, impersonate or defraud anyone",
          "promote violence, violent extremism, self-harm, or any illegal activity",
          "post NSFW content outside of age-restricted channels",
          "infringe anyone's copyright, trademark or other rights",
          "load a game file into Retro, the retro console player on notsogames.com and in NotSoBot's Discord Activity, unless You have the right to use it, for example because You own a legitimate copy of the game and the law where You live allows it, or because its rights holder licenses it for this, or use Retro to share, distribute or obtain games You don't have the right to",
          "spam, automate or abuse commands, get around rate limits, premium restrictions or blocks, or interfere with the Service's operation or security",
          "scrape, mine or bulk-collect data through the Service, or use the Service to collect information about other Discord users",
          "violate the Discord Terms of Service, Discord Community Guidelines or any applicable law",
        ]},
        {type: 'paragraph', text: "Server administrators can disable commands, block users or channels, and remove NotSoBot from their server at any time, and You can remove a user-installed NotSoBot from your account at any time."},
      ],
    },
    {
      title: "Section 4 - Your Content and Output",
      blocks: [
        {type: 'paragraph', text: "You keep whatever rights You have in Your Content. You give Us a limited, worldwide, non-exclusive license to store, process, transform and display Your Content only as needed to run the Service for You, for example to edit an image You sent, save a tag You created, or send You a reminder. This license ends when Your Content is deleted, except where We are required to keep it under Section 7 or Section 8."},
        {type: 'paragraph', text: "You are responsible for Your Content and must have the right to use it with the Service. Output is provided for You to use as You like, subject to these Terms and the rights of others. Output may be similar to output generated for other users."},
        {type: 'paragraph', text: "Tags You create in a server, or publish to the tag directory, can be seen and used by others in that server or in the directory. Server administrators may edit or remove tags in their server. Media editor templates You publish to the Template Hub can be seen and used by anyone, and We may take a template off the hub."},
      ],
    },
    {
      title: "Section 5 - AI Features",
      blocks: [
        {type: 'paragraph', text: "Some commands use artificial intelligence to generate text, images, audio, transcriptions, translations and descriptions of media. AI output can be wrong, offensive or misleading. Don't rely on it for medical, legal, financial or safety decisions, and check anything important yourself."},
        {type: 'paragraph', text: "AI providers only receive data when You use an AI feature (the ai command, a tag that uses AI, or voice cloning), and when a safety flag is reviewed by AI (Section 7). The prompt, any media You provide, and any messages You reply to with the ai command are sent to the company that runs the AI model being used, only to generate Your result. Our Privacy Policy lists these companies. They handle it under their own terms and privacy policies. Other AI features, such as image generation and transcription, run on Our own servers. We do not use Discord message content to train machine learning or AI models."},
        {type: 'paragraph', text: "Voice cloning creates a voice from the audio You provide that only You can use through the Service. Voices cloned from November 15, 2026 are made on Our own servers, and their audio is not sent to anyone else unless You choose to clone or move a voice to fish.audio, which then receives its audio. Older voices were made by fish.audio (ElevenLabs for voices cloned before October 21, 2026), which received their audio. We keep the audio clips a voice is made from, so You can change them and so the voice can be moved to another cloning service. You may only clone your own voice, or a voice whose owner has given You explicit permission. Deleting a cloned voice also deletes it from the cloning service it was made with, along with its audio clips."},
      ],
    },
    {
      title: "Section 6 - Data We Store",
      blocks: [
        {type: 'paragraph', text: "We only store data needed to provide the Service's features, keep it secure and prevent abuse. Our Privacy Policy explains this in more detail. Depending on which features You use, We store:"},
        {type: 'list', items: [
          "Discord account information: your user ID, username, discriminator, avatar, account flags, and the ID of your DM channel with NotSoBot.",
          "Your settings: language, timezone, units, response display preferences, file upload preferences, selected AI models and personality, text-to-speech voice, and default font for captions and memes.",
          "Server information and settings for servers NotSoBot is in: server ID, name, icon, features, language, timezone, custom prefixes, default font, AI settings, and the rules for who can use which commands along with who added each rule.",
          "Logging settings: if a server enables logging, the channel and webhook used to post logs, including the webhook token. Log events are sent to that webhook and are not kept by Us.",
          "Command replies: the IDs of your command message, its channel, the command used, and NotSoBot's reply, so that editing or deleting your command can update or remove the reply. The text of your command message is not stored.",
          "Command usage statistics: which command was used, when, how it was started, how it ended and how long it took, the language of the reply, and the server, channel and user IDs involved. Separately, and without any IDs: hourly counts of which buttons were pressed, how often a premium store link was shown and on which command, and of the first word (up to 32 characters) of messages that used a prefix but matched no command.",
          "Feature usage statistics, kept without the content involved: for each NotSoAI reply, the model, the token counts, how long it took, how it ended (it went through, was refused or failed, and why) and whether it was a voice reply, but never the prompt or the reply; for each code run, the language, how it ended (its exit code, a timeout, or running out of memory) and how long it took, but not the code or its output; each time NotSoCredits are spent or refunded, what they were for and which credits paid; when reminders are set, delivered or deleted, but not their text; and when premium server slots are added or removed. These come with the user and server IDs involved. Server warnings and timed bans are counted without any user IDs: when they're given and removed, and what gave or removed them. Separately, and without any IDs: daily counts of background jobs that failed and of downloads by the website they came from.",
          "Tags: names, content, variables, attached media, usage counts and directory listings for tags You create.",
          "Reminders: reminder text, times, and the channel and message they belong to.",
          "Reports You send with the report command, including the text, the server, channel and message IDs involved, and Our review notes.",
          "Game room chat: signed-in users can send messages under the same conduct rules as the rest of the Service. We scan typed messages before showing them. Only the last 50 messages are kept in the room, and its chat is deleted when it closes. Our team keeps copies of reported messages with up to 20 nearby messages for context, and keeps blocked text with a child-safety flag, as described in Our Privacy Policy.",
          "Uploaded files: files You ask NotSoBot to host, their file names, sizes, dimensions and a file hash (BLAKE2b).",
          "Media editor: a copy of the file You open in the editor, your edits, the files You add to it as overlays or audio, preview copies, and for the Discord Activity, the Activity, server and channel it was opened in, who launched it, and its rooms' names and a hash of their passwords, templates You save: their names, edits and the files they use, how many times they've been used, and a hash of the password if You lock one, the description and preview of templates You publish to the Template Hub, which templates You've used or reported, invites You make, game rooms with their players' scores and words, and game points.",
          "AI requests: the prompt, including any messages You replied to with the ai command, along with the instructions, model, generated response, any error and token counts.",
          "Cloned voices: the voice's name, what is needed to use the voice (a short list of numbers describing how it sounds, or for an older voice the ID of the voice stored at fish.audio or ElevenLabs), and the speech from the audio clips it was made from.",
          "Saved fonts: the font files You (or a server's members) save to use by name, with their names, original file names, sizes, a file hash (SHA-256), who saved them and a preview image.",
          "Purchases: premium entitlements and subscription status received from Discord. Payments are processed by Discord, and We never see your payment details.",
          "Website and API use: if You log in to notsobot.com, a Discord OAuth2 access and refresh token with the scopes You approved, your login sessions and their browser user agent, and request logs including the IP address, user agent, path and response time. The Discord Activity logs You in from the signed note Discord adds to its requests instead of a Discord login, and saves the session the same way.",
          "Safety records: information about content flagged by Our automated safety systems, described in Section 7.",
          "Retro: nothing. The game files You load into Retro, their saves (including save states and their small screenshots) and your Retro control and sound settings are stored only in your browser on your device, and never reach Our servers. What's kept on notsogames.com and in the Discord Activity is kept separately, and clearing your browser's site data or using a private window can lose it.",
        ]},
        {type: 'paragraph', text: "We do not read or store messages that aren't directed at NotSoBot. NotSoBot only reads other messages when a command You run needs them. Recent messages read to find an image or build a word cloud are only used to complete that command and are not saved. Messages You reply to with the ai command are sent to the AI provider and stored as part of that AI request."},
        {type: 'paragraph', text: "We never sell, rent or license data from the Service. We don't share it with data brokers, advertising networks or other monetization services, and We don't use it to profile Discord users, track their relationships, or make eligibility decisions about anyone. We only use aggregated or de-identified data, such as total command counts, to improve the Service."},
      ],
    },
    {
      title: "Section 7 - Content Safety",
      blocks: [
        {type: 'paragraph', text: "To keep the Service safe and legal, media and prompts processed by NotSoBot may be scanned by automated safety systems. If something is flagged, We may block the result or refuse to host it, and We keep a record of the flag containing:"},
        {type: 'list', items: [
          "the user, server, channel, message and command involved",
          "the prompt, if the command used one",
          "the URL the media came from",
          "a cryptographic hash (SHA-256) and a perceptual hash (PDQ) of the media",
          "the safety scores and the action taken",
        ]},
        {type: 'paragraph', text: "We don't keep flagged media itself. So a flag can be reviewed, We keep up to 8 of its flagged frames as small images for up to 26 hours, or up to 7 days while it waits for Our team. We delete them when the flag is dismissed, and keep them for up to 7 days after it is confirmed so a report We're required to make can include them, unless the account is under a legal hold; frames are never kept for flags about child safety. Hashes can't be turned back into the original media, and We use them to recognize and block the same media if it's uploaded again."},
        {type: 'paragraph', text: "Flags may be reviewed by Our team, who may view the kept frames, or fetch the flagged media again from the URL it came from while reviewing. That copy is only shown to the reviewer and is not kept. Flags may also be reviewed first by an AI model (Anthropic's Claude), which is sent the kept frames, the flagged media or the text, the command, the prompt and the safety scores but not who or where it came from; only its highly confident decisions are applied without a person looking, and flags about child safety are only reviewed by Our team. Flags found to be mistaken are dismissed. If a review confirms content that breaks these Terms or the law, We may block the users or servers involved, report the content to Discord, and report it to law enforcement or other authorities when the law requires it or when We believe it's needed to protect someone's safety. Apparent child sexual abuse material is reported to the National Center for Missing & Exploited Children (NCMEC), as US law requires, along with the account's details, the IP addresses of its recent website logins, where the content came from and the kept frames, as Our Privacy Policy describes. Flag records are kept to prevent repeat abuse, and for as long as the law requires for content We report."},
      ],
    },
    {
      title: "Section 8 - Data Retention and Deletion",
      blocks: [
        {type: 'list', items: [
          "Links between your command messages and NotSoBot's replies are deleted after 14 days of inactivity.",
          "Temporary files are deleted automatically when they expire.",
          "Media editor documents are deleted 14 days after their last edit (28 with premium), and their preview copies after a day or two.",
          "AI requests, including any messages You replied to, are deleted after 30 days. Their usage statistics, which never include the prompt or the reply, are kept like other usage statistics.",
          "Tags, reminders, cloned voices and saved fonts are deleted when You delete them. A server's saved fonts are deleted with the server's data.",
          "Server settings are kept if NotSoBot is removed from a server, so they still apply if it is added back. A server owner can ask Us to delete them.",
          "If We place a legal hold on an account, for example while We report it to the authorities, its data is kept past the times above and can't be deleted until the hold is lifted, and We keep copies of what's changed or deleted while it lasts. We may not tell You.",
          "Other data is kept while You use the Service, and deleted when You ask Us to delete it or when We no longer need it to provide the Service.",
        ]},
        {type: 'paragraph', text: "You can ask Us for a copy of your data, or to delete it, by using the report command or emailing privacy@notsocompany.com from the address linked to your request. We'll delete it within 30 days, except data We must keep for legal reasons (including while an account is under a legal hold), to deal with abuse, or for safety records under Section 7. Deleting your data may remove your tags, settings and premium perks."},
        {type: 'paragraph', text: "If We learn that data from the Service was accessed without authorization, We will notify Discord and affected users as required by the Discord Developer Terms of Service and applicable law."},
      ],
    },
    {
      title: "Section 9 - Third-party Services",
      blocks: [
        {type: 'paragraph', text: "The Service depends on Third-party Services, including Discord, AI providers, search and media sources, and infrastructure and error-monitoring providers. Content You request from websites such as YouTube, Reddit, Google or TikTok is fetched only to complete your command. Each Third-party Service has its own terms and privacy policy, and We are not responsible for their content, policies or practices."},
        {type: 'paragraph', text: "Retro's emulators, FCEUmm (GPL-2.0) and mGBA (MPL-2.0), are third-party open-source software under their own licenses, and run in a separate player page whose source is available at https://github.com/NotSoLLC/notsogames.retro. Those licenses only apply to the emulators, and don't change these Terms for the rest of the Service."},
      ],
    },
    {
      title: "Section 10 - Premium",
      blocks: [
        {type: 'paragraph', text: "Some features require NotSoBot Premium. Premium is purchased through Discord, and Discord's own terms, billing and refund policies apply to those purchases. Premium perks may change over time. If your access is ended for breaking these Terms, You won't be refunded for unused time unless the law requires it."},
        {type: 'paragraph', text: "NotSoCredits are only for using the Service. They have no cash value and can't be sold or exchanged, and the only way to move them is giving them to a server, which can't be undone. Weekly credits don't carry over to the next week, except NotSoPremium Max's, which roll over up to a limit and end when Max does. If a credit pack is refunded or charged back, We take back its credits, even ones already spent or given away, which can leave You with a negative balance. Costs and weekly amounts may change over time."},
      ],
    },
    {
      title: "Section 11 - Reporting Problems",
      blocks: [
        {type: 'paragraph', text: "If You find a bug, a security problem, or someone using NotSoBot in a way that breaks these Terms, the Discord Terms of Service or the Discord Community Guidelines, report it with the report command or by email at privacy@notsocompany.com. We review reports and take action where appropriate, which may include removing content and blocking users or servers. You can also report problems to Discord directly."},
        {type: 'paragraph', text: "Copyright complaints (DMCA): We respond to notices of claimed copyright infringement under the U.S. Digital Millennium Copyright Act. Our designated agent to receive them, registered with the U.S. Copyright Office (DMCA-1087707), is:"},
        {type: 'list', items: [
          "Copyright Agent, Not So LLC",
          "254 Chapman Rd, Ste 208 #8692, Newark, Delaware 19702, United States",
          "Phone: +1 302-314-5805",
          "Email: copyright@notsocompany.com",
        ]},
        {type: 'paragraph', text: "To be effective, a notice must be in writing and include: (1) a physical or electronic signature of a person authorized to act for the owner of the copyright; (2) identification of the copyrighted work claimed to be infringed, or a representative list if there are several; (3) identification of the material claimed to be infringing and information reasonably sufficient for Us to locate it, such as a link, a message link, or the server, channel or command involved; (4) your name, address, telephone number and, if available, email address; (5) a statement that You have a good faith belief that the use complained of isn't authorized by the copyright owner, its agent or the law; and (6) a statement that the information in the notice is accurate and, under penalty of perjury, that You're authorized to act for the copyright owner. We may share a notice with the person who provided the material."},
        {type: 'paragraph', text: "If material You provided was removed or disabled because of a notice and You believe that was a mistake or a misidentification, You can send Our designated agent a counter-notice containing: (1) your physical or electronic signature; (2) identification of the material that was removed or disabled and where it appeared before; (3) a statement under penalty of perjury that You have a good faith belief the material was removed or disabled as a result of mistake or misidentification; and (4) your name, address and telephone number, and a statement that You consent to the jurisdiction of the federal district court for the judicial district where your address is (or, if your address is outside the United States, any judicial district in which We may be found), and that You'll accept service of process from the person who sent the notice or their agent. Unless the person who sent the notice tells Us they've filed a court action to restrain You, We may restore the material 10 to 14 business days after receiving a valid counter-notice."},
        {type: 'paragraph', text: "Where appropriate, We disable access to the Service for users who repeatedly infringe others' copyrights. Game files loaded into Retro never reach Our servers, so there's no hosted copy of anyone's game for Us to remove, but We act on notices about anything We do host. Sending a notice or counter-notice that knowingly misrepresents infringement can make You liable for damages."},
      ],
    },
    {
      title: "Section 12 - Termination",
      blocks: [
        {type: 'paragraph', text: "We may block, suspend or limit any user or server's access to the Service at any time, with or without notice, including for breaking these Terms. You can stop using the Service at any time by removing NotSoBot from your servers or your account."},
      ],
    },
    {
      title: "Section 13 - \"AS IS\" and \"AS AVAILABLE\" Disclaimer",
      blocks: [
        {type: 'paragraph', text: "The Service is provided \"AS IS\" and \"AS AVAILABLE\" with all faults and without warranty of any kind. To the maximum extent permitted by law, the Company disclaims all warranties, whether express, implied or statutory, including warranties of merchantability, fitness for a particular purpose, title and non-infringement. We don't promise that the Service will be uninterrupted, error-free, secure or accurate, or that any Output will meet your needs."},
        {type: 'paragraph', text: "Some jurisdictions don't allow some of these exclusions, so some of them may not apply to You. In that case they apply to the greatest extent the law allows."},
      ],
    },
    {
      title: "Section 14 - Limitation of Liability",
      blocks: [
        {type: 'paragraph', text: "To the maximum extent permitted by law, the Company's total liability to You for anything related to the Service is limited to the amount You paid for the Service in the 12 months before the claim, or 100 USD if You haven't paid anything. The Company is not liable for any indirect, incidental, special or consequential damages, including lost profits, lost data or loss of privacy, arising from your use of or inability to use the Service, even if We were told such damages were possible."},
      ],
    },
    {
      title: "Section 15 - Governing Law and Disputes",
      blocks: [
        {type: 'paragraph', text: "These Terms are governed by the laws of the State of Delaware, United States, excluding its conflict of law rules. If You have a concern or dispute about the Service, You agree to first try to resolve it informally by contacting Us. If You live in the European Union or United Kingdom, You also benefit from any mandatory consumer protections of the country where You live."},
        {type: 'paragraph', text: "You represent that You are not located in a country subject to a United States government embargo, and that You are not on any United States government list of prohibited or restricted parties."},
      ],
    },
    {
      title: "Section 16 - General",
      blocks: [
        {type: 'paragraph', text: "If any part of these Terms can't be enforced, the rest stays in effect. Not enforcing a part of these Terms doesn't waive our right to enforce it later. These Terms may be translated, but the English version controls if there's a conflict."},
      ],
    },
    {
      title: "Section 17 - Changes to These Terms",
      blocks: [
        {type: 'paragraph', text: "We may update these Terms from time to time. If a change is material, We'll make reasonable efforts to give at least 30 days' notice, for example on the website or in NotSoBot's support server, before it takes effect. Continuing to use the Service after a change takes effect means You accept the updated Terms."},
      ],
    },
    {
      title: "Section 18 - Contact Us",
      blocks: [
        {type: 'paragraph', text: "Questions about these Terms, data requests and reports can be sent to privacy@notsocompany.com, or through NotSoBot's report command."},
      ],
    },
  ],
};
