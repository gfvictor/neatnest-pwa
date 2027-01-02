'use client'

import { useItem } from '@neatnest/lib/inventory'
import { useQueryId } from '@neatnest/lib/useQueryId'
import { LoadError, LoadingRows } from './ListState'
import { ObjectDetails } from './ObjectDetails'
import { Screen } from './Screen'

export function ObjectScreen() {
  const id = useQueryId()
  const { item, failed, retry } = useItem(id)

  return (
    <Screen>
      {item ? (
        <ObjectDetails key={id} item={item} />
      ) : (
        <div className="p-5 pt-(--top)">
          {failed ? <LoadError onRetry={retry} /> : <LoadingRows height="h-16" />}
        </div>
      )}
    </Screen>
  )
}
