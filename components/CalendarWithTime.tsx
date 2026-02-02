"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Clock2Icon, CalendarIcon } from "lucide-react"
import { format } from "date-fns"

// Define the shape of the data being sent back
export interface InterviewSlot {
  date: Date;
  formattedDate: string;
  startTime: string;
  endTime: string;
}

interface CalendarWithTimeProps {
  onSelectSlot: (slot: InterviewSlot) => void;
}

export function CalendarWithTime({ onSelectSlot }: CalendarWithTimeProps) {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [startTime, setStartTime] = React.useState("10:30")
  const [endTime, setEndTime] = React.useState("12:30")

  const handleConfirm = () => {
    if (date) {
      onSelectSlot({
        date,
        formattedDate: format(date, "PPP"),
        startTime,
        endTime,
      });
    }
  };

  return (
    <Card className="w-[400px] sm:w-[320px] shrink-0 overflow-hidden shadow-sm border">
      <CardHeader>
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <CalendarIcon className="h-4 w-4" />
          {date ? format(date, "PPP") : "Select a date"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="p-0 flex justify-center"
        />
      </CardContent>
      <CardFooter className="bg-muted/50 border-t flex-col gap-4 p-4">
        <FieldGroup className="w-full grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="time-from">Start Time</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="time-from"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
              <InputGroupAddon>
                <Clock2Icon className="h-4 w-4 text-muted-foreground" />
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="time-to">End Time</FieldLabel>
            <InputGroup>
              <InputGroupInput
                id="time-to"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
              <InputGroupAddon>
                <Clock2Icon className="h-4 w-4 text-muted-foreground" />
              </InputGroupAddon>
            </InputGroup>
          </Field>
        </FieldGroup>
        <Button className="w-full" disabled={!date} onClick={handleConfirm}>
          Confirm Interview Slot
        </Button>
      </CardFooter>
    </Card>
  )
}
