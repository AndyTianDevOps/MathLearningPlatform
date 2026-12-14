import { MenuItem, TextField } from '@mui/material'
import { useLearningStore } from '@/stores/learning.store'

export function GradeSelector() {
  const grade = useLearningStore((state) => state.selectedGrade)
  const setGrade = useLearningStore((state) => state.setSelectedGrade)
  return (
    <TextField
      select
      size="small"
      label="选择年级"
      value={grade}
      onChange={(event) => setGrade(Number(event.target.value))}
    >
      {[1, 2, 3, 4, 5, 6].map((value) => (
        <MenuItem key={value} value={value}>
          {['一', '二', '三', '四', '五', '六'][value - 1]}年级
        </MenuItem>
      ))}
    </TextField>
  )
}
