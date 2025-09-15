<template>
  <div class="max-w-md mx-auto p-4 space-y-4 flex flex-col h-screen">
    <h2 class="text-4xl font-serif">What have you been up to, my love?</h2>

    <input type="file" class="block w-full text-sm" @change="onFileChange" />

    <input
      v-model="title"
      type="text"
      placeholder="Post title"
      class="w-full border rounded p-2 text-base"
    />

    <div v-if="preview" class="mt-2">
      <img :src="preview" alt="preview" class="max-h-60 rounded" />
    </div>

    <button
      class="w-full bg-blue-500 text-white py-2 rounded font-semibold self-end"
      @click="submit"
    >
      Post
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSupabaseClient } from '#imports'

const title = ref('')
const file = ref(null)
const preview = ref(null)
const supabase = useSupabaseClient()
const router = useRouter()

function onFileChange(e) {
  const f = e.target.files[0]
  if (!f) return
  file.value = f
  const reader = new FileReader()
  reader.onload = () => (preview.value = reader.result)
  reader.readAsDataURL(f)
}

async function submit() {
  if (!title.value.trim() || !file.value) {
    alert('Please add a title and image')
    return
  }

  try {
    const filename = `${Date.now()}_${file.value.name}`
    // 1️⃣ upload image to storage
    const { error: uploadErr } = await supabase.storage
      .from('posts')
      .upload(filename, file.value)
    if (uploadErr) throw uploadErr

    // 2️⃣ get public URL
    const { data: publicUrl } = supabase.storage
      .from('posts')
      .getPublicUrl(filename)

    // 3️⃣ insert row into table
    const { error: insertErr } = await supabase.from('posts').insert({
      title: title.value,
      src: publicUrl.publicUrl,
      author: 'andrew',
    })
    if (insertErr) throw insertErr
    alert('Post created!')
    title.value = ''
    file.value = null
    preview.value = null
    router.push('/')
  } catch (err) {
    console.error(err)
    alert('Upload failed')
  }
}
</script>

<style scoped>
/* Minimal styling for mobile */
</style>
