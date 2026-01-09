# 🎨 Makeup Portfolio Customization Guide

## 📞 1. How to Change Contact Information (Phone, Email, Location)

**File to edit:** `src/components/Contact.js`

**Lines 46-71:** Find this section and update your details:

```javascript
const contactInfo = [
  {
    icon: <FaPhone />,
    title: 'Phone',
    content: '+1 (555) 123-4567',        // ← Change this to YOUR phone
    link: 'tel:+15551234567'              // ← Change this too (remove spaces/dashes)
  },
  {
    icon: <FaEnvelope />,
    title: 'Email',
    content: 'hello@bellarose.com',       // ← Change to YOUR email
    link: 'mailto:hello@bellarose.com'    // ← Change to YOUR email
  },
  {
    icon: <FaMapMarkerAlt />,
    title: 'Location',
    content: 'New York, NY',              // ← Change to YOUR location
    link: '#'
  },
  {
    icon: <FaClock />,
    title: 'Hours',
    content: 'Mon-Sat: 9AM-7PM',          // ← Change to YOUR hours
    link: '#'
  }
];
```

**Example:**
```javascript
content: '+91 98765 43210',           // Your Indian phone number
link: 'tel:+919876543210'             // Same number without spaces
```

---

## 🖼️ 2. How to Add Real Photos to Portfolio

Currently using placeholders. Here are **3 options**:

### **Option A: Use Image URLs (Easiest - Recommended)**

1. Upload your photos to a free service like:
   - **Imgur** (https://imgur.com)
   - **Cloudinary** (https://cloudinary.com)
   - **Google Drive** (set to public)

2. **Edit:** `src/components/Portfolio.js` (Lines 17-27)

```javascript
const portfolioItems = [
  { 
    id: 1, 
    category: 'bridal', 
    title: 'Classic Bridal Elegance', 
    description: 'Timeless bridal makeup with soft pink tones',
    image: 'https://i.imgur.com/YOUR_IMAGE_ID.jpg'  // ← Add this line
  },
  // Add image: property to all items
];
```

3. **Update the image display** (Line 82-84):
```javascript
<div className="image-placeholder">
  {item.image ? (
    <img src={item.image} alt={item.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  ) : (
    <div className="makeup-sample"></div>
  )}
</div>
```

### **Option B: Store Images Locally**

1. Create folder: `makeup-portfolio/public/images/portfolio/`
2. Add your photos there (e.g., `bridal1.jpg`, `editorial1.jpg`)
3. Update Portfolio.js:
```javascript
image: '/images/portfolio/bridal1.jpg'
```

### **Option C: Import Images (Advanced)**

Put images in `src/assets/images/` and import them in the component.

---

## 📧 3. Where Form Submissions Go (IMPORTANT!)

**Current Status:** Form does **NOT send anywhere** - it just shows a success message!

**Line 24-44 in Contact.js** - This is fake submission:
```javascript
// This just simulates sending - doesn't actually send!
setTimeout(() => {
  setSubmitMessage('Thank you! Your booking request has been received.');
  // ... resets form
}, 2000);
```

### **Real Solutions to Receive Bookings:**

#### **Solution 1: Email Service (EmailJS - FREE & Easy)**

1. **Sign up:** https://www.emailjs.com (100 emails/month free)
2. **Install:** 
   ```bash
   npm install @emailjs/browser
   ```
3. **Replace the handleSubmit function** in Contact.js:

```javascript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  
  try {
    // Send email using EmailJS
    await emailjs.send(
      'YOUR_SERVICE_ID',      // From EmailJS dashboard
      'YOUR_TEMPLATE_ID',     // From EmailJS dashboard
      {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        service: formData.service,
        date: formData.date,
        message: formData.message
      },
      'YOUR_PUBLIC_KEY'       // From EmailJS dashboard
    );
    
    setSubmitMessage('Thank you! Your booking request has been sent to my email.');
    setFormData({ name: '', email: '', phone: '', service: '', date: '', message: '' });
  } catch (error) {
    setSubmitMessage('Oops! Something went wrong. Please email me directly.');
  }
  
  setIsSubmitting(false);
  setTimeout(() => setSubmitMessage(''), 5000);
};
```

**Result:** You receive booking requests in YOUR email inbox! 📬

---

#### **Solution 2: Google Forms (FREE & Simple)**

1. Create a Google Form with same fields
2. Change your Contact form to submit to Google Sheets
3. You get notifications when someone books

---

#### **Solution 3: WhatsApp Direct (Very Popular in India)**

Add WhatsApp button that sends message directly:

```javascript
// In Contact.js, add this function:
const sendWhatsApp = () => {
  const message = `Hi! I'd like to book:\nName: ${formData.name}\nService: ${formData.service}\nDate: ${formData.date}`;
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};

// Add WhatsApp button in the form
<button type="button" onClick={sendWhatsApp} className="btn btn-whatsapp">
  📱 Book via WhatsApp
</button>
```

---

#### **Solution 4: Database (Advanced - For Real Business)**

- Set up backend with Node.js/Express
- Save bookings to MongoDB/PostgreSQL
- Build admin dashboard to manage bookings
- Send automatic confirmation emails

**Cost:** Requires hosting (~$5-10/month)

---

## 🎯 Quick Start Recommendation:

1. **Change contact info** (5 minutes) ✅
2. **Add photos via URLs** (30 minutes) ✅
3. **Set up EmailJS** (15 minutes) ✅ - **BEST for receiving bookings!**

This way:
- People see your real work
- Bookings come to your email
- Zero hosting costs
- Professional looking site

---

## 📱 Social Media Links

**File:** `src/components/Contact.js` (Lines 108-116)

```javascript
<a href="https://instagram.com/YOUR_HANDLE" className="social-icon">
  <FaInstagram />
</a>
<a href="https://facebook.com/YOUR_PAGE" className="social-icon">
  <FaFacebookF />
</a>
```

---

## ❓ Need Help?

Just ask me to:
- "Set up EmailJS for contact form"
- "Add my Instagram photos to portfolio"
- "Change the artist name from Bella Rose to [YOUR NAME]"
- "Add WhatsApp booking button"

I'll help you implement it! 🚀
