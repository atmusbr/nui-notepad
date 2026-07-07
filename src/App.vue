<script setup>
import { ref, onMounted } from "vue";
import fetchNui from "@utils/fetchNui";
import { useKeyboard } from "@composables/useKeyboard";

const visible = ref(false);
const text = ref("");

onMounted(() => {
  window.addEventListener("message", (event) => {
    if (event.data?.Action === "Open") {
      text.value = event.data.Payload ?? "";
      visible.value = true;
    }
  });
});

useKeyboard(
  "escape",
  () => {
    if (!visible.value) return;
    fetchNui("Save", { Text: text.value });
    visible.value = false;
  },
  true,
);
</script>

<template>
  <Transition name="notepad">
    <div
      v-show="visible"
      class="fixed right-[100px] bottom-[75px] w-[627px] h-[896px]"
      :style="{
        background: `url('./images/background.webp') no-repeat center 0`,
      }"
    >
      <textarea
        v-model="text"
        maxlength="1500"
        class="block select-text resize-none border-none outline-none bg-transparent overflow-y-scroll mt-[75px] ml-[96px] w-[515px] h-[780px] text-base leading-[29px] font-handwriting"
      />
    </div>
  </Transition>
</template>
