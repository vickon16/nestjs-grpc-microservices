import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';
import {
  ProductRequest,
  ProductResponse,
  ProductServiceController,
  ProductServiceControllerMethods,
} from 'types/proto/products';

@Controller('product')
@ProductServiceControllerMethods()
export class ProductController implements ProductServiceController {
  getProduct(
    request: ProductRequest,
  ): Promise<ProductResponse> | Observable<ProductResponse> | ProductResponse {
    return {
      name: 'product',
      price: 1000,
      productId: request.productId,
    };
  }
}
