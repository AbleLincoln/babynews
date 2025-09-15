<template>
  <div class="m-auto max-w-3xl">
    <h1 id="logo">BABY NEWS</h1>
    <main class="pb-6 bg-amber-50">
      <ul>
        <post-item
          v-for="post in posts"
          :key="post.id"
          :post="post"
          :comments="comments.filter((c) => c.post === post.id)"
          :reacts="reacts.filter((r) => r.post === post.id)"
        />
      </ul>
    </main>
    <footer class="fixed flex justify-center w-full bottom-0 pb-2">
      <NuxtLink
        class="rounded-full bg-blue-500 p-2 px-4 shadow text-white text-xl"
        to="/post"
      >
        +
      </NuxtLink>
    </footer>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient()

const { data: posts } = await useAsyncData('posts', async () => {
  const { data } = await supabase
    .from('posts')
    .select()
    .order('created_at', { ascending: false })

  return data
})

const { data: comments, refresh: refreshComments } = await useAsyncData(
  'comments',
  async () => {
    const { data } = await supabase.from('comments').select()
    return data
  }
)
onMounted(() => {
  supabase
    .channel('public:comments')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'comments' },
      (payload) => {
        console.log('got it!', payload)
        refreshComments(payload)
      }
    )
    .subscribe((status) => console.log('Channel status:', status))
})

const { data: reacts, refresh: refreshReacts } = await useAsyncData(
  'reacts',
  async () => {
    const { data } = await supabase.from('reacts').select()
    return data
  }
)
onMounted(() => {
  supabase
    .channel('public:reacts')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'reacts' },
      (payload) => {
        console.log('got it!', payload)
        refreshReacts(payload)
      }
    )
    .subscribe((status) => console.log('Channel status:', status))
})
</script>
