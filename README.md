# 📋 Form Builder

A minimal yet powerful form builder application built with Vue.js 3. Create, customize, and manage forms with an intuitive drag-and-drop interface.

## ✨ Features

- **Drag & Drop Interface**: Easily add fields to your form by dragging from the palette
- **7 Field Types**: Text, Email, Number, Textarea, Dropdown, Checkbox, and Radio buttons
- **Live Preview**: See how your form looks as you build it
- **Form Validation**: Built-in validation for required fields, email format, and number ranges
- **Import/Export**: Save forms as JSON files and import them later
- **Submission Management**: Collect and view form submissions
- **Export Submissions**: Download submissions as JSON or CSV
- **No Backend Required**: Everything runs in the browser with localStorage

## 🚀 Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📖 Usage Guide

### Creating a Form

1. **Start from Home**: Click "➕ New Form" to create a new form
2. **Add Fields**: Drag field types from the left palette onto the canvas
3. **Configure Fields**: Click on a field to edit its properties in the right panel
   - Change labels and placeholders
   - Mark fields as required
   - Add options for dropdowns, checkboxes, and radio buttons
   - Set min/max values for number fields
4. **Organize**: Drag fields to reorder them
5. **Save**: Click "💾 Save" to store your form

### Managing Forms

- **View All Forms**: The home page shows all your saved forms
- **Edit**: Click "✏️ Edit" to modify a form
- **Export**: Click "📤 Export" to download the form as JSON
- **Import**: Click "📥 Import Form" to load a form from a JSON file
- **Delete**: Click "🗑️ Delete" to remove a form

### Form Preview & Submissions

1. Click "👁️ Preview" while editing to see the live form
2. Fill out and submit the form to test it
3. Click "📊 Submissions" on any form to view collected data
4. Export submissions as JSON or CSV for analysis

## 🏗️ Project Structure

```
src/
├── components/
│   ├── builder/
│   │   ├── FormBuilder.vue      # Main builder interface
│   │   ├── FieldPalette.vue     # Field types palette
│   │   ├── FormCanvas.vue       # Drop zone for fields
│   │   └── FieldConfig.vue      # Field settings panel
│   ├── fields/
│   │   ├── InputField.vue       # Text/Email/Number fields
│   │   ├── TextareaField.vue    # Textarea field
│   │   ├── DropdownField.vue    # Dropdown field
│   │   ├── CheckboxField.vue    # Checkbox field
│   │   └── RadioField.vue       # Radio button field
│   ├── preview/
│   │   └── FormPreview.vue      # Live form preview
│   ├── FormsManager.vue         # Forms list & management
│   └── SubmissionsViewer.vue    # View submissions
├── composables/
│   ├── useFormBuilder.js        # Form building logic
│   ├── useFormStorage.js        # localStorage CRUD
│   └── useSubmissions.js        # Submission handling
├── utils/
│   └── fieldTypes.js            # Field type definitions
├── App.vue                      # Root component
└── main.js                      # App entry point
```

## 🔧 Field Types

| Field Type | Description | Configuration Options |
|------------|-------------|----------------------|
| Text | Single-line text input | Label, Placeholder, Required |
| Email | Email input with validation | Label, Placeholder, Required |
| Number | Numeric input | Label, Placeholder, Min, Max, Required |
| Textarea | Multi-line text input | Label, Placeholder, Rows, Required |
| Dropdown | Select from options | Label, Options, Required |
| Checkbox | Multiple choice | Label, Options, Required |
| Radio | Single choice | Label, Options, Required |

## 💾 Data Storage

All data is stored locally in your browser using localStorage:
- **Forms**: Stored with schema, fields, and metadata
- **Submissions**: Linked to form IDs with timestamp
- **Import/Export**: Forms are portable as JSON files

## 🎨 Customization

The application uses a clean, modern design with:
- Primary color: `#646cff` (Vite purple)
- Responsive layout
- Smooth transitions and animations
- Light color scheme

To customize colors, edit the CSS variables and class styles in component files.

## 🛠️ Technologies Used

- **Vue 3**: Progressive JavaScript framework with Composition API
- **Vite**: Fast build tool and dev server
- **vue-draggable-plus**: Drag and drop functionality
- **localStorage**: Browser storage for data persistence

## 📝 Form JSON Schema

Forms are stored in this structure:

```json
{
  "id": "unique-form-id",
  "name": "Contact Form",
  "description": "Get in touch with us",
  "fields": [
    {
      "id": "field-id",
      "type": "text",
      "label": "Name",
      "placeholder": "Enter your name",
      "required": true
    }
  ],
  "createdAt": "2026-02-09T17:00:00.000Z",
  "updatedAt": "2026-02-09T17:00:00.000Z"
}
```

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🎯 Future Enhancements

Possible improvements:
- Conditional logic (show/hide fields based on answers)
- File upload field type
- Rich text editor field
- Form templates
- Theme customization
- Backend integration option
- Multi-page forms
- Field validation patterns
- Collaboration features

---

Built with ❤️ using Vue.js

