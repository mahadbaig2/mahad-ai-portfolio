# Portfolio analytics

The site uses GTM container `GTM-PV79SSR4` and GA4 stream `G-L8BS8RGH73`. Keep GA4 page-view measurement enabled for browser history changes. The site sends the portfolio events below to that same stream. They require no additional GTM trigger or tag.

| GA4 event | Meaning | Parameters |
| --- | --- | --- |
| `article_view` | Opened a Writing article or its Blog alias | `content_slug` |
| `case_study_view` | Opened a Work detail page | `content_slug` |
| `contact_click` | Clicked an email or designated LinkedIn contact link | `contact_method` |
| `resume_download_click` | Clicked an available résumé link | |
| `resume_request_click` | Clicked a résumé request link | |
| `assistant_message_sent` | Started an assistant text request | |
| `assistant_response_received` | Received the completed assistant response | |

Clicks measure intent. They do not establish that an email was sent or a PDF was downloaded. Assistant events exclude message text, answers and session IDs. Custom events send the path without query parameters.

In the GA4 property, register `content_slug` and `contact_method` as event-scoped custom dimensions. Mark `contact_click`, `resume_download_click`, and `resume_request_click` as key events if they match your reporting goals. Use Traffic acquisition for channel performance, Landing page for entry pages, and Explore to compare content slugs and subsequent contact clicks. Link the verified Search Console property in GA4 for organic search query and landing-page reports.

Review Enhanced Measurement and the Google tag settings in the GA4 stream. The site’s own events carry no form values. Disable automatic form interactions and user-provided data collection if the property does not intentionally use them. Set query-parameter redaction for `q` to keep chat prompt queries out of built-in page-view reporting. Review consent settings before changing the site's collection rules.

To verify changes, use Tag Assistant or inspect requests to `/g/collect` in developer tools. Check a page load, client-side navigation to a Work or Writing detail, contact and résumé clicks, and an assistant text response. Confirm the measurement ID and event parameters. GA4 DebugView or Realtime verifies receipt by the property.
