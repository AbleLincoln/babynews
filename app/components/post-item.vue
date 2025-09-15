<template>
  <li class="bg-amber-50 pb-6">
    <NuxtImg :src="post.src" class="w-full" />
    <div class="flex p-4 justify-end">
      <label
        v-for="(react, i) in REACTS"
        :key="react.icon"
        @click="toggleReact(react.type, i)"
      >
        <Icon
          :name="react.icon"
          class="text-4xl cursor-pointer ml-4"
          :class="{
            grayscale:
              clicked !== i && !reacts.find((r) => r.type === react.type),
          }"
        />
      </label>
    </div>
    <div class="p-4 pt-0">
      <h2>
        <b>{{ post.author }}</b>
        {{ post.title }}
      </h2>
      <ul>
        <li v-for="comment in comments" :key="comment.key">
          <b>{{ comment.author }}</b> {{ comment.content }}
        </li>
      </ul>
      <form @submit.prevent="submit">
        <label class="flex mt-2 relative">
          <input
            v-model="content"
            type="text"
            class="bg-white border rounded-xl border-black/20 px-2 py-1 w-full"
            placeholder="Talk your shit..."
          />
          <button
            class="flex flex-col justify-center absolute right-0 bg-[#4fd1d9] h-full rounded-r-xl"
            type="submit"
          >
            <Icon
              name="emojione:right-arrow-curving-up"
              class="text-3xl cursor-pointer"
            />
          </button>
        </label>
      </form>
    </div>
  </li>
</template>

<script setup>
const supabase = useSupabaseClient()

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  comments: {
    type: Array,
    required: false,
    default: () => [],
  },
  reacts: {
    type: Array,
    default: () => [],
  },
})

const content = ref('')
async function submit() {
  if (!content.value) return

  try {
    const { error: insertErr } = await supabase.from('comments').insert({
      post: props.post.id,
      content: content.value,
      // @todo fix
      author: 'andrew',
    })
    if (insertErr) throw insertErr

    content.value = ''
  } catch (error) {
    console.error(error)
    alert('you messed up')
  }
}

// reactions
const REACTS = [
  { icon: 'emojione:blowfish', type: 'blowfish' },
  { icon: 'emojione:face-with-tongue', type: 'tongue' },
  { icon: 'emojione:crying-face', type: 'cry' },
  { icon: 'emojione:kissing-face-with-closed-eyes', type: 'kiss' },
  { icon: 'emojione:face-with-tears-of-joy', type: 'laugh' },
  { icon: 'emojione:smiling-face-with-heart-eyes', type: 'heart' },
]

// this is so dumb, but...
const clicked = ref(-1)

async function toggleReact(type, i) {
  console.log('here')

  try {
    if (props.reacts.find((r) => r.type === type)) {
      clicked.value = -1
      // is checked
      console.log('removing')

      const { error: insertErr } = await supabase
        .from('reacts')
        .delete()
        .eq('post', props.post.id)
        .eq('type', type)
      if (insertErr) throw insertErr
    } else {
      clicked.value = i

      console.log('killing')

      const { error: insertErr } = await supabase.from('reacts').insert({
        post: props.post.id,
        type,
      })
      if (insertErr) throw insertErr
    }
  } catch (error) {
    console.error(error)
    alert('you messed up')
  }
}
</script>
