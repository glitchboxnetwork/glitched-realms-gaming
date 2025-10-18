import { IntegrationShowcase, Integration } from '@/components/ui/integration-showcase';

const integrationsData: Integration[] = [
  {
    name: 'Notion',
    description: 'Send submissions to Notion.',
    iconSrc: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
  },
  {
    name: 'Google Sheets',
    description: 'Send submissions to a sheet.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/google-sheets-logo-icon.svg',
  },
  {
    name: 'Airtable',
    description: 'Send submissions to Airtable.',
    iconSrc: 'https://cdn.iconscout.com/icon/free/png-512/free-airtable-logo-icon-svg-download-png-1254387.png',
  },
  {
    name: 'Webhooks',
    description: 'Send events for new submissions to HTTP endpoints.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/webhooks.svg',
  },
  {
    name: 'Slack',
    description: 'Send Slack messages for new submissions.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg',
  },
  {
    name: 'Coda',
    description: 'Send submissions to Coda.',
    iconSrc: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAiklEQVR4AWNwL/ChKx5YC79khSQC8X8q40SsFgIlOEAKaIQ5sFkoQ0MLZYa9hfyjFpKKDwNxIBBrQ3EdbVIpZj5DNo8f6pDDID61LKwjoZSh3EKQPnpa+HA4W4hIffS2cA6dLCScUqH58SEIU9FCRHxCM3sgFM8ZLUtpbuFIqfHp34iifzNx+Le8AdWFLhdVBCcKAAAAAElFTkSuQmCC',
  },
  {
    name: 'Google Analytics',
    description: 'Analyze traffic sources, visitor behavior and time spent.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/google-analytics-3.svg',
  },
  {
    name: 'Meta Pixel',
    description: 'Measure and optimize your ad campaigns.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/meta-3.svg',
  },
  {
    name: 'Zapier',
    description: 'Send submissions to your favorite tools.',
    iconSrc: 'https://cdn.worldvectorlogo.com/logos/zapier.svg',
  },
  {
    name: 'Make',
    description: 'Send submissions to your favorite tools.',
    iconSrc: 'https://registry.npmmirror.com/@lobehub/icons-static-png/1.74.0/files/dark/make-color.png',
  },
  {
    name: 'Pipedream',
    description: 'Send submissions to your favorite tools.',
    iconSrc: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcBAMAAACAI8KnAAAAMFBMVEUz0ow004s00os00osz0Ywr0Ygc0INC1ZJV2Zxw3qrN8+GJ5buw7dD////i+e+i6ccrH71KAAAABXRSTlMIiuv/iksBsyIAAACfSURBVHgBY2BUNoYDIwcGZ2MkYMgAkkRIMwAJ07Tg0IowMB/EjVy1ddeqNa0wbvTdV3fv3l2B4ILALSTuvXV3706Fc++1pa+9ewzOvW9suvfuMmTuvLvPULnX8HKf4TLqTmn4WSSL7p6cf/duK5Ij3yI7EgReIrh3/t5904zg3jevKDZG4gJJXFzLV6+RueYd7XCuMigo4QGLFuxokQIA5VCQSPPORxwAAAAASUVORK5CYII=',
  },
  {
    name: 'And many more',
    description: 'Integrate with thousands of tools using Zapier, Make or Pipedream.',
    iconSrc: 'https://img.icons8.com/fluency/96/menu-squared-2.png',
  },
];

const WorkflowAutomation = () => {
  return (
    <IntegrationShowcase
      title="Workflow Automation"
      subtitle="Streamline your business operations with powerful automation solutions. Connect your tools and eliminate repetitive tasks to focus on what matters most."
      illustrationSrc="https://tally.so/images/demo/v2/strategy.png"
      illustrationAlt="A person working on a checklist"
      integrations={integrationsData}
    />
  );
};

export default WorkflowAutomation;
