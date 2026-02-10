import 'reflect-metadata';

function endpointAnnotation(path: string, method: string, type: string): MethodDecorator {
    return (target, propertyKey, descriptor) => {
        Reflect.defineMetadata('route:path', path, descriptor.value!);
        Reflect.defineMetadata('route:method', method, descriptor.value!);
        Reflect.defineMetadata('route:type', type, descriptor.value!);
    };
}

export function Get(path: string): MethodDecorator {
    return endpointAnnotation(path, 'get', 'json');
}

export function Post(path: string): MethodDecorator {
    return endpointAnnotation(path, 'post', 'json');
}

export function Put(path: string): MethodDecorator {
    return endpointAnnotation(path, 'put', 'json');
}

export function Delete(path: string): MethodDecorator {
    return endpointAnnotation(path, 'delete', 'json');
}
