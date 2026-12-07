# How does TypeScript enforce type safety in this object-oriented program?
* TypeScript checks that you pass the right types (like numbers instead of text) and match expected method names at compile time when you run npx tsc, catching mistakes before your code runs.

# How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
* By letting PhysicalProduct and DigitalProduct reuse shared properties, setup, and base formatting from Product instead of rewriting them in both classes.

# What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
* Encapsulation keeps internal data and rules inside the class that owns them, while public, private, and protected control who can read or use each piece.

# If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
* Polymorphism makes adding SubscriptionProduct straightforward because existing code can work with it through the shared Product type without changing the main loop or tax function.