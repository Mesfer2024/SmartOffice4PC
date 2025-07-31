# Smart Office Builder.io Integration Setup

## Overview

This document outlines how to integrate the Smart Office system components with Builder.io for visual content management and page building.

## Components Prepared for Builder.io

### Layout Components
- **SmartOfficeLayout** - Main application layout with sidebar and header
- **SmartOfficeHeader** - Top navigation header with Saudi Arabia branding
- **SmartOfficeSidebar** - Collapsible navigation sidebar

### Content Components
- **ServiceCard** - Individual service display card with usage metrics
- **ServiceGrid** - Grid layout for displaying multiple services
- **StatsCard** - Statistics display card with trend indicators
- **DashboardSection** - Complete dashboard section with stats and services

### Text Components
- **ArabicTitle** - Arabic text titles with various heading levels
- **ArabicText** - Arabic text content with RTL support

## Installation Steps

### 1. Install Builder.io SDK

```bash
npm install @builder.io/sdk-react
# or
yarn add @builder.io/sdk-react
```

### 2. Environment Setup

Create or update your `.env.local` file:

```env
NEXT_PUBLIC_BUILDER_API_KEY=your-builder-io-api-key-here
```

### 3. Register Components

Import and register the components in your Builder.io setup:

```typescript
import { Builder } from '@builder.io/sdk-react';
import { customComponents } from './builder-registry';

// Register all Smart Office components
customComponents.forEach(component => {
  Builder.registerComponent(component.component, component);
});
```

### 4. Create Builder.io Pages

Use the catch-all route pattern for Builder.io pages:

```typescript
// app/[[...slug]]/page.tsx
import { Content, fetchOneEntry } from '@builder.io/sdk-react';

export default async function Page({ params, searchParams }) {
  const content = await fetchOneEntry({
    apiKey: process.env.NEXT_PUBLIC_BUILDER_API_KEY!,
    model: 'page',
    userAttributes: { urlPath: '/' + (params?.slug?.join('/') || '') },
    options: searchParams,
  });

  return <Content content={content} apiKey={process.env.NEXT_PUBLIC_BUILDER_API_KEY!} model="page" />;
}
```

## Component Features

### Smart Office Layout
- **Responsive Design**: Works on all screen sizes
- **Theme Support**: Light and dark modes
- **RTL Support**: Full Arabic language support
- **Collapsible Sidebar**: Space-efficient navigation
- **User Management**: Authentication and user menus

### Service Components
- **Usage Metrics**: Display service usage percentages
- **Status Indicators**: Active, inactive, maintenance states
- **Interactive Cards**: Hover effects and clickable links
- **Custom Icons**: Lucide React icons with color customization

### Arabic Text Support
- **RTL Layout**: Right-to-left text direction
- **Font Support**: Noto Sans Arabic integration
- **Responsive Typography**: Scales across device sizes
- **Color Customization**: Builder.io color picker support

## Customizable Properties

### SmartOfficeLayout
- `title`: Main application title
- `subtitle`: Organization subtitle
- `logoUrl`: Custom logo image
- `theme`: Light or dark mode
- `sidebarOpen`: Initial sidebar state

### ServiceCard
- `title`: Service name
- `description`: Service description
- `icon`: Lucide icon name
- `color`: Primary color
- `gradient`: CSS gradient classes
- `usage`: Usage percentage (0-100)
- `status`: Service status
- `href`: Link destination

### ArabicTitle
- `text`: Title content
- `level`: Heading level (h1-h6)
- `color`: Text color
- `alignment`: Text alignment
- `gradient`: Gradient text effect

## Builder.io Models

### Page Model
Used for creating full pages with Smart Office components. Configure in Builder.io dashboard:

1. Go to Models in Builder.io
2. Create/edit the "page" model
3. Enable targeting by URL
4. Add custom fields as needed

### Section Model (Optional)
For reusable sections:

1. Create "section" model
2. Configure for reusable blocks
3. Use in page compositions

## Development Mode

The components include development mode detection for Builder.io environments:

```typescript
const isDev = hostname.includes('fly.dev') || hostname.includes('builder.io') || hostname === 'localhost';
```

This provides mock data when running in Builder.io editor.

## Example Usage

See `client/pages/BuilderExample.tsx` for a complete example of how to use all Smart Office components together.

## Styling

Components use Tailwind CSS for styling with:
- Dark mode support via `dark:` classes
- Responsive breakpoints
- Arabic font families
- Custom gradients and colors

## Integration with Existing System

The Builder.io components are designed to work alongside your existing Smart Office system:

1. **Authentication**: Components detect development mode and provide appropriate user data
2. **Navigation**: Links integrate with your existing routing
3. **API Calls**: Service status and data can be connected to your backend
4. **Theming**: Matches your existing design system

## Next Steps

1. **Get Builder.io API Key**: Sign up at builder.io and get your API key
2. **Install Dependencies**: Add Builder.io SDK to your project
3. **Register Components**: Import the registry file and register components
4. **Create Content**: Use Builder.io visual editor to create pages
5. **Deploy**: Your Builder.io content will be dynamically rendered

## Support

For Builder.io specific questions, refer to:
- [Builder.io Documentation](https://www.builder.io/c/docs)
- [Builder.io React SDK](https://github.com/BuilderIO/builder/tree/main/packages/react)

For Smart Office component customization, modify the components in `client/components/builder/`.
