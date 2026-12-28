# SURXTECH website

This is a static HTML, CSS and JavaScript website. It includes business services, CAD and training information, project capabilities, contact options and business technology guides.

## Run locally

From this directory, run `python -m http.server 5500` and open `http://localhost:5500/`. The service and blog URLs use directory index files, so serve the site over HTTP.

## Publish

Deploy the contents of this directory to a static host that serves directory index files. Configure HTTPS and the preferred www host, and verify the domain before publishing. The canonical URLs and sitemap currently use `https://www.surxtech.com/`.

## Search and analytics

See [SEO-AUDIT.md](SEO-AUDIT.md) for the audit, keyword map, validation results and 90-day plan. Verify Search Console with the actual account and submit `/sitemap.xml` after deployment.

The existing SURXTECH GA4 measurement ID is configured in each page. The consent banner loads analytics only after the visitor allows it. Visitors can change their choice from the footer. Verify incoming events in GA4 after publishing.

Confirm contact details, the Google Maps pin and business information before publishing. Use only verified testimonials and images for which the company has permission.
