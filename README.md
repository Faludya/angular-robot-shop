

# Angular Robot Shop

## Overview

This is an Angular application for a robot parts shop. The app demonstrates modern Angular concepts including components, services, signals, and data binding.

## How Angular Works

When an Angular app runs, it follows this flow:
1. **index.html** loads first
2. Uses `<app-root>` selector to load our main app component  
3. The selector runs the **app.html** template file

- **Index.html** → defines what we want to render via our app component
- **Main.ts** → initializes and configures our app with global services/components

## TypeScript Fundamentals

### Static Typing

Angular leverages TypeScript's strong typing system:

```typescript
let name: string;
let age: number;
let birthDate: Date;
```

> 💡 The TypeScript compiler will throw an error if you try to assign a different type to the variable

### Interfaces

Define object structures with compile-time safety:

```typescript
interface ICat {
  name: string;
  age?: number; // Optional property
}

// Declaration:
let fluffy: ICat;
```

### Classes

```typescript
class Cat {
  private name: string; // This is optional but still being used
  private color: string; // This adds a new property
  
  constructor(name: string, color: string) {
    this.name = name;
    this.color = color;    
  }
  
  private speak(): void { 
    console.log('My name is: ' + this.name);
  }
}

// Shorthand constructor syntax:
class Cat {
  constructor(private name: string, private color: string) {}
}
```

> ⚠️ Class members are **public** by default. Use `private` for encapsulation.

## Angular Components

### Generating Components

Use Angular CLI to generate component files:

```bash
ng generate component catalog --type=component
```

This creates 4 files:
- `catalog.component.css` → Component styles
- `catalog.component.html` → HTML template with Angular syntax  
- `catalog.component.spec.ts` → Unit tests
- `catalog.component.ts` → TypeScript logic and class definition

### Component Structure

```typescript
import { Component } from '@angular/core';

//Decorator
@Component({

  // A component selector identifies how to use this component inside another component's template
  selector: 'app-catalog',
  imports: [],
  // These 2 define the paths to the files where we define the HTML and CSS
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {
  // Component logic here
}
```

A decorator is a special TypeScript feature that can be used to attach metadata to a class or other unit of code.
We are using this component decorator to tell Angular to treat this class as a component and to define some attributes for our CatalogComponent. This metadata is what pulls these 3 files together to create a single Angular component.
> app.ts is the top-most component that is always displayed when our app is first loaded in the browser

### Using Components

To use a component in another component it needs to be imported:

```typescript
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CatalogComponent } from "./catalog/catalog.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CatalogComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'joes-robot-shop';
}
```

> 📝 **Note**: Modern Angular uses **standalone components** - each component imports what it needs to "stand alone"

### Component Prefix

Change the component selector prefix in `angular.json`:

```json
{
  "prefix": "bot" // Changes from 'app-catalog' to 'bot-catalog'
}
```

## Lifecycle Hooks

Implement lifecycle events with these 3 steps:

1. **Import** the lifecycle interface
2. **Implement** it on your component class  
3. **Create** the lifecycle method

```typescript
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'bot-home',
  templateUrl: './home-component.html',
  styleUrl: './home-component.css'
})
export class HomeComponent implements OnInit {
  constructor() {}
  // You need to add 'ng' to the front of the hook method name
  ngOnInit(): void {
    // Add logic you want to happen when the even fires 
  }
}
```

## Data Binding

### Interpolation Expressions

```html
<!-- Basic expressions -->
<h1>2 + 2 = {{ 2 + 2 }}</h1>

<!-- Component properties -->
<img src="{{ '/images/robot-parts/' + product.imageName }}">
<h2>{{ product.name }}</h2> 
<p>{{ product.description }}</p>
<p>Part type: {{ product.category }}</p>
```

> ⚠️ **Limitation**: Only simple operations allowed (no `Math.round()`, etc.)

### Attribute Binding

Use square brackets `[]` for one-way data binding:

```html
<!-- Instead of interpolation -->
<img alt="{{ product.name }}">

<!-- Use attribute binding -->
<img [alt]="product.name" [src]="getImageUrl(product)">
```
Adding '[ ]' brackets to an attribute name causes Angular to evaluate the attribute value as an expression. But this is only a 1 way binding, from the component class to the HTML attribute.
If we have an input box:

- if we change the value from the component then the change would be visible in the browser
- if the user changes the value of the input box it would not change the value in the component class
We can also bind functions like so:
```typescript
<img [src]="getImageUrl(product)" [alt]="product.name">
//in Component class:
getImageUrl(product : IProduct){
    return '/images/robot-parts/' + product.imageName;
  }
```

### Event Binding

Handle events with parentheses `()`:

```html
<button class="cta" (click)="addToCart(product, $event)">Buy</button>
```

```typescript
addToCart(product: IProduct, event: MouseEvent): void {
  product.name += ' (Added to cart)';
  console.log(event);
}
```

## Signals (Modern Angular)

For **asynchronous change detection**, Angular uses **signals**:

```typescript
export class ProductDetailsComponent {
  product: IProduct;
  availableInventory = signal(3);

  addToCart(product: IProduct, event: MouseEvent): void {
    setTimeout(() => 
      this.availableInventory.update((p) => p - 1), 3000
    );
  }
}
```

> 🔥 An Angular **signal**  is like a variable that automatically tracks dependencies and notifies Angular when it changes, thus allowing the UI to update without manually forcing change detection. 

## Component Communication

### Input Properties

Pass data from parent to child component:

```typescript
// Child component (product-details.ts)
product = input.required<IProduct>();

// Parent component template (catalog.component.html)
<li>
  <bot-product-details [product]="products[0]"></bot-product-details>
</li>
```
To pass data into a component, all we have to do is define and input property, and then in the parent component when we render the child component, we pass data into that input property by using an input binding.

## Control Flow

### For Loops with Tracking

Use `@for` with **track clause** for performance:

```html
@for (product of products; track product.id) {
  <li>
    <bot-product-details [product]="product"></bot-product-details>
  </li>
}
```

> 🚀 **Performance Tip**: Tracking allows Angular to re-render only changed items, not the entire list

## Styling

### Conditional CSS Classes

```html
<!-- Single class -->
<p [class.strikethrough]="product().discount > 0">
  {{ product().price | currency }}
</p>

<!-- Multiple classes -->
<p [ngClass]="{
  strikethrough: product().discount > 0, 
  'another-class': true
}">
  {{ product().price | currency }}
</p>
```

### Host Styling

Apply styles to the entire component using `:host`:

```css
:host {
  display: flex;
  justify-content: space-between;
  padding: 20px 25px;
  border-bottom: 2px solid #999;
}

:host img {
  width: 125px;
  margin-right: 25px;
}
```

> 💡 **Tip**: Instead of creating a new `<div class="newStyle">`, you can apply CSS styles to the entire component using the `:host` selector, which targets the component's root element.

## API Integration

### CORS Considerations

- **API Server**: Port 8081
- **Angular App**: Port 4200

Modern Angular uses **signals** for reactive data fetching:

```typescript
export class ProductsService {
  private resource = httpResource(() => '/api/products');

  getProducts() {
    return computed(() => this.resource.value() ?? []);
  }
}
```

---

## Development Server

Start the development server:

```bash
npm start
```

The app will be available at `http://localhost:4200`

