import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { FaStarOfLife } from "react-icons/fa";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

function FormInput({
  name = "name",
  label,
  placeholder = "",
  disabled = false,
  type = "text",
  form = [],
  selectOption = [],
  radioOption = [],
  required = false,
  style = "",
  dateFormat = "",
  timeFormat = "HH:mm",
  search = false,
  clearable = false,
  textAreaValue = "",
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [date, setDate] = useState(undefined);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredOptions = selectOption?.filter((opt) =>
    opt?.label?.toLowerCase()?.includes(searchTerm?.toLocaleLowerCase())
  );

  useEffect(() => {
    if (type === "date" && !form.getValues(name)) {
      const today = new Date();
      form.setValue(name, today.toISOString());
      setDate(today);
    }
  }, [type, name, form]);

  return (
    <FormField
      control={form?.control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col gap-2 w-full relative">
          <FormLabel className="flex gap-1 items-center">
            {type === "checkbox" ? "" : label}
            {required && <FaStarOfLife className="text-red-500 text-[8px]" />}
          </FormLabel>

          {/* Input Types */}
          <FormControl>
            <div>
              {type === "text" && (
                <Input
                  disabled={disabled}
                  placeholder={placeholder}
                  className={style}
                  {...field}
                />
              )}

              {type === "email" && (
                <Input
                  disabled={disabled}
                  type={"email"}
                  placeholder={placeholder}
                  className={style}
                  {...field}
                />
              )}

              {type === "password" && (
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder={placeholder}
                    className={style}
                    {...field}
                  />
                  <div
                    className="absolute right-3 top-2.5 cursor-pointer text-gray-400"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </div>
                </div>
              )}

              {type === "select" && (
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <button
                      disabled={disabled}
                      className={cn(
                        "w-full text-left font-normal px-3 min-h-10 text-sm border border-input dark:bg-input/30 rounded-md text-white",
                        !field.value && "text-muted-foreground",
                        style
                      )}
                    >
                      {field.value
                        ? filteredOptions?.find(
                            (opt) => opt.value === field.value
                          )?.label || field.value
                        : placeholder}
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    className="min-w-[--radix-popover-trigger-width] p-2 max-h-[300px] bg-popover overflow-y-auto border-input"
                    align="start"
                  >
                    {/* Search bar */}
                    {search && (
                      <div className="mb-2">
                        <Input
                          placeholder="Search..."
                          className="bg-cblack6/40 text-cwhite border border-input"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          onMouseDown={(e) => e.stopPropagation()}
                          onFocus={(e) => e.stopPropagation()}
                        />
                      </div>
                    )}

                    {/* Clear option */}
                    {clearable && (
                      <div
                        onClick={() => field.onChange(null)}
                        className="cursor-pointer text-sm text-red-400 p-2 hover:bg-muted-foreground rounded-sm"
                      >
                        ✕ Clear selection
                      </div>
                    )}

                    {/* Options */}
                    {filteredOptions.length === 0 ? (
                      <div className="text-sm text-cwhite3 p-2">
                        No options found
                      </div>
                    ) : (
                      <div className="grid gap-1">
                        {filteredOptions.map((option, index) => (
                          <div
                            key={index}
                            onClick={() => {
                              field.onChange(option.value);
                              setOpen(false);
                            }}
                            className={cn(
                              "p-2 cursor-pointer rounded-sm hover:bg-cblack6 text-sm text-cwhite2",
                              field.value === option.value && "text-cyellow"
                            )}
                          >
                            {option.label}
                          </div>
                        ))}
                      </div>
                    )}
                  </PopoverContent>
                </Popover>
              )}

              {type === "multiselect" && (
                <Popover>
                  <PopoverTrigger asChild>
                    <button
                      disabled={disabled}
                      className={cn(
                        "w-full text-left font-normal px-3 py-1.5 border text-sm dark:bg-input/30 border-input rounded-md text-white min-h-[40px]",
                        (!field.value || field.value.length === 0) &&
                          "text-muted-foreground",
                        style
                      )}
                    >
                      {Array.isArray(selectOption) && selectOption.length === 0
                        ? "No items available"
                        : field?.value?.length
                        ? selectOption
                            .filter((opt) => field.value.includes(opt.value))
                            .map((opt) => opt.label)
                            .join(", ")
                        : placeholder || "Select options"}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="min-w-[--radix-popover-trigger-width] p-2 max-h-[300px] overflow-y-auto border-input"
                    align="start"
                  >
                    <div className="mb-2">
                      <Input
                        placeholder="Search..."
                        className="bg-cblack6/40 text-cwhite border border-input"
                        onChange={(e) =>
                          setSearchTerm(e.target.value.toLowerCase())
                        }
                      />
                    </div>

                    {filteredOptions.length === 0 ? (
                      <div className="text-sm text-cwhite3 p-2">
                        {selectOption?.length > 0
                          ? "No options match your search"
                          : "No items available"}
                      </div>
                    ) : (
                      <div className="grid gap-1 sm:grid-cols-1 md:grid-cols-2">
                        {filteredOptions.map((option) => {
                          const isChecked = field.value?.includes(option.value);
                          return (
                            <div
                              key={option?.value}
                              onClick={() => {
                                const newValue = isChecked
                                  ? field.value.filter(
                                      (val) => val !== option.value
                                    )
                                  : [...(field.value || []), option.value];
                                field.onChange(newValue);
                              }}
                              className="flex items-center cursor-pointer p-1.5 hover:bg-cblack6 rounded-sm gap-2"
                            >
                              <Checkbox
                                checked={isChecked}
                                onCheckedChange={() => {
                                  const newValue = isChecked
                                    ? field.value.filter(
                                        (val) => val !== option.value
                                      )
                                    : [...(field.value || []), option.value];
                                  field.onChange(newValue);
                                }}
                              />
                              <span className="text-sm text-cwhite2">
                                {option.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </PopoverContent>
                </Popover>
              )}

              {type === "date" && (
                <div className="relative text-cwhite2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        className={cn(
                          "w-full text-left font-normal px-3 py-2 border dark:bg-input/30 border-input rounded-md",
                          !field.value && "text-muted-foreground",
                          style
                        )}
                      >
                        {field.value
                          ? format(new Date(field.value), "PPP")
                          : placeholder}

                        <CalendarIcon className="absolute top-2 right-2 inline-block text-gray-400" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 text-cwhite2 border-input"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(selectedDate) => {
                          if (selectedDate) {
                            try {
                              const formattedDate =
                                dateFormat && typeof dateFormat === "string"
                                  ? format(selectedDate, dateFormat)
                                  : selectedDate.toISOString();

                              setDate(selectedDate);
                              field.onChange(formattedDate);
                            } catch (error) {
                              console.error("Invalid date format:", error);
                              field.onChange(selectedDate.toISOString());
                            }
                          }
                        }}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              {type === "time" && (
                <Input
                  type="time"
                  placeholder={placeholder}
                  step="60"
                  className={`${style}`}
                  value={field.value ?? ""}
                  onChange={(e) => {
                    const value = e.target.value;
                    const formattedTime =
                      timeFormat === "HH:mm" ? value.slice(0, 5) : value;
                    field.onChange(formattedTime);
                  }}
                />
              )}

              {type === "textarea" && (
                <Textarea
                  placeholder={placeholder}
                  className={style}
                  textAreaValue={textAreaValue}
                  {...field}
                />
              )}

              {type === "number" && (
                <Input
                  type="number"
                  placeholder={placeholder}
                  className={style}
                  {...field}
                />
              )}

              {type === "checkbox" && (
                <div className="flex items-center gap-2">
                  <Checkbox
                    id={name}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <Label className="cursor-pointer" htmlFor={name}>
                    {label}
                  </Label>
                </div>
              )}

              {type === "radio" && (
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="flex gap-4"
                >
                  {radioOption.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value}>{option.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </div>
          </FormControl>
          <FormMessage className={"absolute -bottom-5.5 left-0 text-red-500"} />
        </FormItem>
      )}
    />
  );
}

export default FormInput;
