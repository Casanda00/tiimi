import { Request, Response } from 'express';
import { notFoundHandler } from '../../middleware/notFoundHandler';

describe('Not Found Handler Middleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;

  beforeEach(() => {
    mockRequest = {
      path: '/api/nonexistent',
      method: 'GET',
    };
    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
  });

  it('should return 404 status', () => {
    notFoundHandler(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.status).toHaveBeenCalledWith(404);
  });

  it('should return not found error message', () => {
    notFoundHandler(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.json).toHaveBeenCalledWith({
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found',
        path: '/api/nonexistent',
      },
    });
  });

  it('should include the request path in error response', () => {
    mockRequest.path = '/api/users/12345';
    
    notFoundHandler(mockRequest as Request, mockResponse as Response);

    expect(mockResponse.json).toHaveBeenCalledWith({
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found',
        path: '/api/users/12345',
      },
    });
  });
});
