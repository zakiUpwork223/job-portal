import { ErrorCodeEnums } from './error-codes.enum';

export const ErrorCodeStatuses = (data) => {
  const { status, column_name, customMessage } = data;
  let errorMessage = '';
  switch (status) {
    case ErrorCodeEnums.P2000:
      errorMessage = `The provided value for the column is too long for the column ${column_name}`;
      break;
    case ErrorCodeEnums.P2001:
      errorMessage = `Record not found`;
      break;
    case ErrorCodeEnums.P2002:
      errorMessage = `${column_name} must be unique`;
      break;
    case ErrorCodeEnums.P2003:
      errorMessage = `Id does not exist for: ${column_name}`;
      break;
    case ErrorCodeEnums.P2006:
      errorMessage = `The provided value for the column ${column_name} is not valid`;
      break;
    case ErrorCodeEnums.P2007:
      errorMessage = `Data validation error: Data is not valid`;
      break;
    case ErrorCodeEnums.P2011:
      errorMessage = `${column_name} must have a value`;
      break;
    case ErrorCodeEnums.P2012:
      errorMessage = `${column_name} value is required`;
      break;
    case ErrorCodeEnums.CUSTOM_ERROR:
      errorMessage = customMessage;
      break;
    default:
      errorMessage = `Some Error Occured`;
      break;
  }
  return errorMessage;
};
