import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parseISO ,isValid } from "date-fns";
import { toast } from "sonner";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const handleThunkApi = async ({
  type, // "create" | "update" | "delete" | "get"
  payload,
  dispatch,
  thunks, // object: { create, update, delete, get }
  form,
  onSuccess,
  clearAction,
  successMsg,
  errorMsg = "Something went wrong",
  showSuccess = true,
  entity = "Item",
}) => {
  try {
    if (clearAction) dispatch(clearAction());

    let thunkToCall;

    switch (type) {
      case "create":
        thunkToCall = thunks.create;
        break;
      case "update":
        thunkToCall = thunks.update;
        break;
      case "delete":
        thunkToCall = thunks.delete;
        break;
      case "get":
        thunkToCall = thunks.get;
        break;
      default:
        throw new Error("Invalid type provided");
    }

    if (!thunkToCall) {
      toast.error(`Thunk for type "${type}" not provided`);
      return;
    }

    const res = await dispatch(thunkToCall(payload));

    if (thunkToCall.fulfilled.match(res)) {
      const defaultMsgs = {
        create: `${entity} created successfully!`,
        update: `${entity} updated successfully!`,
        delete: `${entity} deleted successfully!`,
        get: `${entity} fetched successfully!`,
      };
      const MSG = successMsg || defaultMsgs[type];
      if (showSuccess && MSG) toast.success(MSG);
      if (form) form.reset();
      if (onSuccess) onSuccess();
      if (clearAction) dispatch(clearAction());
      return res;
    } else if (thunkToCall.rejected.match(res)) {
      toast.error(res.payload || errorMsg);
      return res;
    }
  } catch (error) {
    toast.error(errorMsg);
    return { error };
  }
};

export const dateFormater = (val, dateFormat = "yyyy-MM-dd") => {
  if (!val) return "";
  try {
    const date = val instanceof Date ? val : parseISO(val);
    if (!isValid(date)) return "";
    return format(date, dateFormat);
  } catch {
    return "";
  }
};
