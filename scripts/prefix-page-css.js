/**
 * Prefix all component CSS files with page-level selector so styles only apply on that page.
 * Usage: node scripts/prefix-page-css.js
 */
const fs = require('fs');
const path = require('path');

const COMPONENTS_DIR = path.join(__dirname, '../src/components');
const STYLES_DIR = path.join(__dirname, '../src/styles');

// Map: CSS filename (without path) -> page wrapper class (without leading dot)
const CSS_TO_PAGE_CLASS = {
  'AIDevelopment.css': 'page-ai-development',
  'About.css': 'page-home',
  'AboutPage.css': 'page-about',
  'AgenciesPage.css': 'page-agencies',
  'APIReferencePage.css': 'page-api-reference',
  'BlockChainDevelopment.css': 'page-blockchain-development',
  'BlogPage.css': 'page-blog',
  'BookDemo.css': 'page-book-demo',
  'CareersPage.css': 'page-careers',
  'CaseStudiesPage.css': 'page-case-studies',
  'CloudSolutionsPage.css': 'page-cloud-solutions',
  'Contact.css': 'page-contact',
  'ContactPage.css': 'page-contact',
  'ContactSupportPage.css': 'page-contact-support',
  'CustomSolutionsPage.css': 'page-custom-solutions',
  'DigitalPlatformsPage.css': 'page-digital-platforms',
  'DigitalTransformationPage.css': 'page-digital-transformation',
  'DocumentationPage.css': 'page-documentation',
  'ECommercePage.css': 'page-ecommerce',
  'EdTechPage.css': 'page-edtech',
  'EnterprisesPage.css': 'page-enterprises',
  'FinTechPage.css': 'page-fintech',
  'Footer.css': 'page-footer',
  'FullStackDevelopment.css': 'page-full-stack-development',
  'HealthTechPage.css': 'page-healthtech',
  'Header.css': 'page-header',
  'HelpCenterPage.css': 'page-help-center',
  'Hero.css': 'page-home',
  'Hero-mobile.css': 'page-home',
  'IndustriesPage.css': 'page-industries',
  'IntegrationServicesPage.css': 'page-integration-services',
  'ITConsultationPage.css': 'page-it-consultation',
  'ITRecruitmentPage.css': 'page-it-recruitment',
  'JavaScriptTypeScriptPage.css': 'page-javascript-typescript',
  'MaintenanceSupportPage.css': 'page-maintenance-support',
  'MissionVisionPage.css': 'page-mission-vision',
  'Mobile-Cards-Enhancement.css': 'page-mobile-cards-enhancement',
  'MobileAppDevelopment.css': 'page-mobile-app-development',
  'OurStoryPage.css': 'page-our-story',
  'OurTeamPage.css': 'page-our-team',
  'PortfolioPage.css': 'page-portfolio',
  'PricingPage.css': 'page-pricing',
  'PrivacyPage.css': 'page-privacy',
  'PythonDevelopmentPage.css': 'page-python-development',
  'ReactNativePage.css': 'page-react-native',
  'ReactNodePage.css': 'page-react-nodejs',
  'SaaSDevelopmentPage.css': 'page-saas-development',
  'Services.css': 'page-home',
  'ServicesPage.css': 'page-services',
  'SignIn.css': 'page-signin',
  'SMEsPage.css': 'page-smes',
  'SoftwareProductDevelopment.css': 'page-software-product-development',
  'StartupsPage.css': 'page-startups',
  'TechSupportPage.css': 'page-tech-support',
  'TermsPage.css': 'page-terms',
  'UIUXDesign.css': 'page-uiux-design',
};

function prefixSelectors(css, prefix) {
  const prefixWithSpace = prefix + ' ';
  let result = '';
  let keyframeDepth = 0;
  let inKeyframes = false;
  const lines = css.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('@keyframes') || trimmed.startsWith('@-webkit-keyframes') || trimmed.startsWith('@-moz-keyframes')) {
      inKeyframes = true;
      keyframeDepth = 0;
      result += line + '\n';
      continue;
    }
    if (inKeyframes) {
      keyframeDepth += (line.match(/\{/g) || []).length - (line.match(/\}/g) || []).length;
      result += line + '\n';
      if (keyframeDepth <= 0) inKeyframes = false;
      continue;
    }
    if (trimmed.startsWith('@font-face')) {
      result += line + '\n';
      continue;
    }

    // Check if this line is a selector line (ends with " {" and looks like a selector)
    const selectorMatch = line.match(/^(\s*)([^\{]+)\s*\{\s*$/);
    if (selectorMatch) {
      const indent = selectorMatch[1];
      const selector = selectorMatch[2].trim();
      if (selector && !selector.startsWith('@') && /^[.#\[a-zA-Z]/.test(selector)) {
        const prefixed = selector.split(',').map(s => prefixWithSpace + s.trim()).join(', ');
        line = indent + prefixed + ' {';
      }
    }

    result += line + '\n';
  }

  return result.replace(/\n+$/, '\n');
}

function processFile(filePath, pageClass) {
  if (!fs.existsSync(filePath)) {
    console.warn('Skip (not found):', filePath);
    return;
  }
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes(pageClass + ' ')) {
    console.log('Already prefixed:', filePath);
    return;
  }
  const newContent = prefixSelectors(content, '.' + pageClass);
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log('Prefixed:', filePath);
}

function main() {
  for (const [cssName, pageClass] of Object.entries(CSS_TO_PAGE_CLASS)) {
    const componentPath = path.join(COMPONENTS_DIR, cssName);
    processFile(componentPath, pageClass);
  }
  console.log('Done.');
}

main();
