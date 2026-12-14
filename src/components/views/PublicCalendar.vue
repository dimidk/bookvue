<script setup>
//v14 deploy with the option when there is no authentication.

import { ref, reactive } from "vue";
import FullCalendar from "@fullcalendar/vue3";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";

import publicAxios from "../../publicAxios.js";
const singleEvent = reactive({
  id: "",
  title: "",
  start: "",
  end: "",
  extendedProps: {
    labname: "",
  },
});

const calendar = ref(null);

async function fetchEvents(info, successCallback, failureCallback) {
  try {
    const response = await publicAxios.get("/api/public");

    const events = response.data.map((event) => ({
      // id: event.id,
      extendedProps: {
        labname: event.labname,
      },
      title: event.title,
      start: event.start,
      end: event.end,
    }));

    singleEvent.id = events[680].id;
    singleEvent.title = events[680].title;
    singleEvent.start = events[680].start;
    singleEvent.end = events[680].end;
    singleEvent.extendedProps.labname = events[680].extendedProps.labname;
    console.log("number of events:", events.length);
    console.log("event with id 680", events[680]);

    successCallback(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    failureCallback(error);
  }
}
</script>

<template>
  <section id="center">
    <h3>Ημερολόγιο Κρατήσεων Εργαστηρίων</h3>

    <FullCalendar
      ref="calendar"
      :options="{
        initialView: 'timeGridWeek',
        plugins: [dayGridPlugin, timeGridPlugin, listPlugin],

        headerToolbar: {
          left: 'listWeek,timeGridWeek,dayGridMonth',
          center: 'title',
          right: 'prev today next',
        },

        selectable: false,
        selectOverlap: false,
        slotMinTime: '08:00',
        slotMaxTime: '20:00',
        height: 'auto',
        width: 'auto',

        // events: [
        //   {
        //     id: 1,
        //     title: singleEvent.title,
        //     start: singleEvent.start,
        //     end: singleEvent.end,
        //     extendedProps: {
        //       labname: singleEvent.extendedProps.labname,
        //     },
        //   },
        //   {
        //     id: 2,
        //     title: singleEvent.title,
        //     start: singleEvent.start,
        //     end: singleEvent.end,
        //     extendedProps: {
        //       labname: 'ΔΕΠΥ Α',
        //     },
        //   },
        // ],
        events: fetchEvents,
        eventOverlap: false,
      }"
    >
      <template #eventContent="arg">
        <div class="fc-event-custom">
          <b v-if="arg.timeText">{{ arg.timeText }}</b>
          <div>{{ arg.event.title }}</div>
          <small>{{ arg.event.extendedProps.labname }}</small>
        </div>
      </template>
    </FullCalendar>
  </section>

  <div class="ticks">
    <b> this is test message </b>
  </div>
</template>
<style scoped></style>
