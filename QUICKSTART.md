# Quick Start Guide

## What You Can Do

### 1. Create a New Form
- Click "➕ New Form" from the home page
- You'll see three panels:
  - **Left**: Field types palette
  - **Center**: Form canvas (drop zone)
  - **Right**: Field settings

### 2. Add Fields to Your Form
- Drag any field type from the left palette
- Drop it onto the center canvas
- The field will appear with default settings

### 3. Configure Fields
- Click on any field in the canvas to select it
- The right panel shows field settings:
  - **Label**: The question/prompt shown to users
  - **Placeholder**: Hint text inside the field
  - **Required**: Make the field mandatory
  - **Options**: For dropdown/checkbox/radio (one per line)
  - **Min/Max**: For number fields
  - **Rows**: For textarea height

### 4. Organize Your Form
- **Reorder**: Drag the `⋮⋮` handle to move fields up/down
- **Duplicate**: Click 📋 to copy a field
- **Delete**: Click 🗑️ to remove a field

### 5. Preview Your Form
- Click "👁️ Preview" to see the live form
- Fill it out and submit to test
- Submissions are saved automatically

### 6. Save Your Form
- Give your form a name (top of builder)
- Add an optional description
- Click "💾 Save" to store it

### 7. Manage Forms
- Return to home to see all forms
- **Edit**: Modify an existing form
- **Export**: Download as JSON file
- **Import**: Load a form from JSON
- **Submissions**: View collected data
- **Delete**: Remove a form

### 8. View Submissions
- Click "📊 Submissions" on any form
- See all submitted data
- Export as JSON or CSV

## Example: Contact Form

Here's how to create a simple contact form:

1. Click "➕ New Form"
2. Name it "Contact Form"
3. Add description: "Get in touch with us"
4. Drag these fields:
   - **Text**: Label = "Full Name", Required = ✓
   - **Email**: Label = "Email Address", Required = ✓
   - **Dropdown**: Label = "Subject", Options = "General Inquiry, Support, Feedback"
   - **Textarea**: Label = "Message", Required = ✓, Rows = 6
5. Click "💾 Save"
6. Click "👁️ Preview" to test

## Tips

- Use **Text** for short answers (name, city, etc.)
- Use **Email** for email validation
- Use **Number** when you need numeric input
- Use **Textarea** for long text (comments, messages)
- Use **Dropdown** when user picks one from many options
- Use **Checkbox** when user can pick multiple
- Use **Radio** when user must pick exactly one

## Keyboard Shortcuts

- Click form name in header → Return to home
- Select field → Edit in right panel
- Drag handle `⋮⋮` → Reorder fields

## Data Storage

Everything is stored in your browser:
- **Forms**: Saved in localStorage
- **Submissions**: Saved in localStorage
- **Export/Import**: Transfer between devices via JSON files

## Troubleshooting

**Form not saving?**
- Check if localStorage is enabled
- Clear browser cache if storage is full

**Can't drag fields?**
- Make sure you're dragging from the palette
- Drop onto the canvas area

**Submissions not showing?**
- Make sure you're viewing the correct form
- Check if form was saved before submitting

---

Need help? Check the README.md for detailed documentation.
