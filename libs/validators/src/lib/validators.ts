import { User, Product } from '@nx-test-workspace/models';

export function isValidUser(user: User): boolean {
  return user.id.length > 0 && user.name.length > 0 && user.email.includes('@');
}

export function isValidProduct(product: Product): boolean {
  return product.id.length > 0 && product.title.length > 0 && product.price > 0;
}

export function validators(): string {
  return 'validators';
}
