# Component Contract: Pet Browsing React Components

**Date**: 2026-05-07  
**Framework**: React 18+ with TypeScript  
**Styling**: Tailwind CSS + MUI

## Components Overview

- `<PetBrowse>` (Page): Main catalog page
- `<CatalogList>` (Container): Manages pet list and filter state
- `<PetTypeFilter>` (Control): Dropdown/select to filter by type
- `<PetCard>` (Presentational): Individual pet card display
- `<PetDetail>` (Page): Detail view for a single pet

---

## PetBrowse (Page)

**Purpose**: Render the main browsing page with filter and catalog.

**Props**: None (uses React Router context)

**State**:
- `selectedType: string | null` — currently selected pet type filter (null = show all)
- `pets: Pet[]` — list of pets from API
- `loading: boolean` — API call in progress
- `error: string | null` — error message if API fails

**Behavior**:
- On mount, fetch all pets from `GET /api/pets`
- When user changes filter (via `<PetTypeFilter>`), update URL query param and re-fetch with `?type=<name>`
- If API fails, display error message to user

**Render**:
```jsx
<div className="min-h-screen bg-gray-50 p-4">
  <h1>Pet Catalog</h1>
  <PetTypeFilter selectedType={selectedType} onTypeChange={handleTypeChange} />
  {loading && <div>Loading pets...</div>}
  {error && <div className="text-red-600">{error}</div>}
  {!loading && <CatalogList pets={pets} selectedType={selectedType} />}
</div>
```

**Tests**:
- Renders page title and filter on mount
- Fetches pets on mount
- Handles API error gracefully
- Filters pets when type changes

---

## CatalogList (Container)

**Purpose**: Render a grid of pet cards.

**Props**:
- `pets: Pet[]` — array of pets to display
- `selectedType: string | null` — currently selected type (for display/state feedback)

**State**: None (stateless component)

**Behavior**:
- Renders empty state if `pets.length === 0`
- Otherwise renders a responsive grid of `<PetCard>` components
- Each card is clickable to navigate to detail view

**Render**:
```jsx
{pets.length === 0 ? (
  <div className="text-center text-gray-500">
    No pets available {selectedType ? `for type "${selectedType}"` : ''}
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {pets.map(pet => (
      <PetCard key={pet.id} pet={pet} />
    ))}
  </div>
)}
```

**Tests**:
- Renders empty state when no pets
- Renders correct number of cards when pets exist
- Cards are clickable

---

## PetTypeFilter (Control)

**Purpose**: Dropdown to select pet type filter.

**Props**:
- `selectedType: string | null` — currently selected type
- `onTypeChange: (type: string | null) => void` — callback when user changes selection

**State**: None

**Behavior**:
- Renders a `<select>` with options: All Pets, Dogs, Cats, Birds, Reptiles, Fishes
- When user selects an option, call `onTypeChange(typeName)` or `onTypeChange(null)` for "All"

**Render**:
```jsx
<div className="mb-4">
  <label htmlFor="typeFilter" className="block text-sm font-medium mb-2">
    Filter by Type
  </label>
  <select
    id="typeFilter"
    value={selectedType || 'all'}
    onChange={(e) => onTypeChange(e.target.value === 'all' ? null : e.target.value)}
    className="px-3 py-2 border rounded"
  >
    <option value="all">All Pets</option>
    <option value="dogs">Dogs</option>
    <option value="cats">Cats</option>
    <option value="birds">Birds</option>
    <option value="reptiles">Reptiles</option>
    <option value="fishes">Fishes</option>
  </select>
</div>
```

**Tests**:
- Renders all type options
- Calls `onTypeChange` with correct value when user selects an option
- Reflects selected value in UI

---

## PetCard (Presentational)

**Purpose**: Display a single pet in card format.

**Props**:
- `pet: Pet` — pet object with `{id, name, type, summary, description, image_url}`

**State**: None

**Behavior**:
- Display pet name, type badge, image, and summary
- Click anywhere on card to navigate to `/pets/{id}` detail view
- Gracefully handle missing image or summary

**Render** (using MUI Card):
```jsx
import { Card, CardMedia, CardContent, Chip, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const PetCard = ({ pet }: { pet: Pet }) => {
  const navigate = useNavigate();

  return (
    <Card 
      onClick={() => navigate(`/pets/${pet.id}`)}
      className="cursor-pointer hover:shadow-lg transition-shadow"
    >
      <CardMedia
        component="img"
        height="200"
        image={pet.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={pet.name}
      />
      <CardContent>
        <Typography variant="h6">{pet.name}</Typography>
        <Chip label={pet.type} size="small" className="mb-2" />
        {pet.summary && <Typography variant="body2" color="textSecondary">{pet.summary}</Typography>}
      </CardContent>
    </Card>
  );
};
```

**Tests**:
- Renders pet name, type badge, image, summary
- Shows placeholder image if `image_url` is null
- Skips summary if missing
- Navigates to detail view on click

---

## PetDetail (Page)

**Purpose**: Render full details for a single pet.

**Props**: None (uses React Router `useParams` to get pet ID)

**State**:
- `pet: Pet | null` — current pet being viewed
- `loading: boolean` — API call in progress
- `error: string | null` — error message if fetch fails

**Behavior**:
- On mount, extract pet ID from URL and fetch from API (or retrieve from parent state if available)
- Display full pet details: name, type, description, image
- Render back button to return to catalog

**Render**:
```jsx
{loading && <div>Loading...</div>}
{error && <div className="text-red-600">{error}</div>}
{pet && (
  <div className="max-w-2xl mx-auto">
    <button onClick={() => navigate(-1)}>← Back to Catalog</button>
    <h1>{pet.name}</h1>
    <p className="text-lg">{pet.type}</p>
    <img src={pet.image_url} alt={pet.name} className="w-full h-auto rounded" />
    <p>{pet.description}</p>
  </div>
)}
```

**Tests**:
- Loads pet by ID from URL
- Displays all pet details
- Back button navigates to previous page
- Handles fetch errors

---

## Shared Types (TypeScript)

```typescript
type Pet = {
  id: number;
  name: string;
  type: string;
  summary?: string;
  description?: string;
  image_url?: string;
};

type PetFilters = {
  type?: string; // Optional pet type filter
};
```

---

## API Integration

All components use a shared `PetService` utility:

```typescript
// src/services/PetService.ts
export const PetService = {
  async getAll(type?: string): Promise<Pet[]> {
    const url = `/henson/api/v1/pets${type ? `?type=${type}` : ''}` ;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch pets');
    const data = await res.json();
    return data.pets || [];
  },
};
```
